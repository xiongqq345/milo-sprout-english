#!/usr/bin/env python3
"""
Pre-generates 100% bundled offline US English + Mandarin Chinese neural audio clips for Milo Sprout.
Single source of truth: loads exact prompts & translations directly from JS modules
(curriculum.js + translations_zh.js), hashes {schema, text, voice, rate, pitch}, and
automatically regenerates any clip whose text or voice parameters changed.
"""

import argparse
import asyncio
import hashlib
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CLIPS_DIR = ROOT / "audio" / "clips"
MANIFEST_PATH = ROOT / "audio" / "manifest.json"

EN_SCHEMA_VERSION = 3
ZH_SCHEMA_VERSION = 3
TEACHER_VOICE = "en-US-AvaNeural"
FRIEND_VOICE = "en-US-AnaNeural"
ZH_VOICE = "zh-CN-XiaoyiNeural"
ZH_RATE = "+2%"
ZH_PITCH = "+22Hz"


def clip_fingerprint(job: dict) -> str:
    schema = ZH_SCHEMA_VERSION if job.get("lang") == "zh-CN" else EN_SCHEMA_VERSION
    payload = {
        "schema": schema,
        "text": job["text"],
        "voice": job["voice"],
        "rate": job["rate"],
        "pitch": job.get("pitch", "+0Hz"),
    }
    raw = json.dumps(payload, ensure_ascii=False, sort_keys=True).encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:16]


def load_curriculum_via_node():
    node_code = """
    Promise.all([
      import('./js/curriculum.js'),
      import('./js/translations_zh.js'),
      import('./js/textbook_episodes.js').catch(() => ({})),
      import('./js/plaza_catalog.js'),
    ]).then(([m, tz, tb, pz]) => {
      const enYesNo = {};
      const zhJobs = [];
      const allItems = [...m.CURRICULUM, ...pz.getPlazaAudioWords(m.CURRICULUM)];
      for (const item of allItems) {
        const yn = m.getYesNoPrompt(item);
        if (yn && yn.en) {
          enYesNo[item.id] = yn;
        }
        const types = [];
        if (item.kind !== 'story') {
          types.push('discover', 'speak');
        }
        if (item.kind === 'letter') {
          types.push('letter');
        } else if (item.kind === 'dialogue') {
          types.push('dialogue');
        } else if (item.kind === 'story') {
          types.push('story');
        } else if (item.kind === 'sentence') {
          types.push('build_sentence');
          if (item.roleplayChoices && item.roleplayChoices.length) types.push('reply_choice');
          if (item.qaQuestion) types.push('qa');
          if (item.contrastOpts && item.contrastOpts.length) types.push('spot_contrast');
        } else {
          types.push('listen');
          if (item.contrastOpts && item.contrastOpts.length) types.push('spot_contrast');
          if (item.roleplayChoices && item.roleplayChoices.length) types.push('reply_choice');
          if (item.sceneId && item.scenePrompt) types.push('scene');
          if (yn) types.push('yesno');
          if (item.qaQuestion) types.push('qa');
        }

        const seenKeys = new Set();
        for (const t of types) {
          const enPrompt =
            t === 'discover' ? item.introText :
            t === 'listen' || t === 'letter' ? item.askText :
            t === 'spot_contrast' ? (item.askText || item.qaQuestion) :
            t === 'reply_choice' ? (item.qaQuestion || item.askText) :
            t === 'scene' ? item.scenePrompt :
            t === 'yesno' ? (yn ? yn.en : '') :
            t === 'qa' ? item.qaQuestion :
            t === 'dialogue' ? item.miloSays :
            t === 'story' ? item.storyQuestion :
            t === 'build_sentence' ? item.introText :
            (item.speakShort || item.word);
          const info = tz.getActivityZh(item, t, enPrompt);
          if (info && info.clipKey && info.text && !seenKeys.has(info.clipKey)) {
            seenKeys.add(info.clipKey);
            zhJobs.push(info);
          }
        }
      }
      console.log(JSON.stringify({
        curriculum: allItems,
        system: m.SYSTEM_CLIPS,
        enYesNo,
        zhJobs,
        textbookLines: tb.TEXTBOOK_LINES || {},
      }));
    });
    """
    out = subprocess.check_output(["node", "--input-type=module", "-e", node_code], cwd=str(ROOT))
    return json.loads(out.decode("utf-8"))


def collect_jobs(data):
    jobs = []
    seen = set()

    def add_job(job):
        if job["key"] in seen:
            return
        seen.add(job["key"])
        job["pitch"] = job.get("pitch", "+0Hz")
        job["hash"] = clip_fingerprint(job)
        jobs.append(job)

    for sys_clip in data["system"]:
        voice = FRIEND_VOICE if sys_clip["voice"] == "friend" else TEACHER_VOICE
        excited = bool(sys_clip.get("excited"))
        is_praise = sys_clip["id"].startswith("sys_praise_") or sys_clip["id"] in (
            "sys_celebrate_finish",
            "sys_high_five",
            "sys_lets_go",
        )
        rate = "+16%" if is_praise else ("+8%" if excited else "+0%")
        pitch = "+22Hz" if is_praise else ("+16Hz" if excited else "+8Hz")
        add_job({
            "key": sys_clip["id"],
            "text": sys_clip["text"],
            "voice": voice,
            "rate": rate,
            "pitch": pitch,
            "lang": "en-US",
        })

    en_yesno = data.get("enYesNo", {})

    for item in data["curriculum"]:
        iid = item["id"]
        kind = item.get("kind", "word")
        stage = item.get("stage", 1)
        # Lively, expressive US preschool & elementary prosody (no sluggish double-slowdown!)
        word_rate = "-4%" if stage <= 4 else ("-2%" if stage <= 8 else "+0%")
        sent_rate = "-2%" if stage <= 4 else ("+0%" if stage <= 8 else "+2%")
        friend_rate = "+3%" if stage <= 6 else "+5%"
        teacher_pitch = "+9Hz" if stage <= 6 else "+6Hz"
        lively_pitch = "+14Hz" if stage <= 6 else "+10Hz"

        short_word = item.get("speakShort") or item["word"]
        clean_word = short_word[0].upper() + short_word[1:] if short_word else item["word"]
        if not clean_word.endswith(("!", ".", "?")):
            clean_word = clean_word + "!"

        add_job({
            "key": f"{iid}__word",
            "text": clean_word,
            "voice": TEACHER_VOICE,
            "rate": word_rate,
            "pitch": teacher_pitch,
            "lang": "en-US",
        })
        if item.get("introText") and kind != "story":
            # Use Milo's lively cartoon friend voice for expressive intros on Stage 1-6!
            intro_voice = FRIEND_VOICE if (stage <= 6 and kind != "letter") else TEACHER_VOICE
            add_job({
                "key": f"{iid}__intro",
                "text": item["introText"],
                "voice": intro_voice,
                "rate": "+1%" if intro_voice == FRIEND_VOICE else sent_rate,
                "pitch": lively_pitch if intro_voice == FRIEND_VOICE else teacher_pitch,
                "lang": "en-US",
            })
        if item.get("askText") and (kind not in ("dialogue", "story", "sentence") or item.get("contrastOpts")):
            add_job({
                "key": f"{iid}__ask",
                "text": item["askText"],
                "voice": TEACHER_VOICE,
                "rate": sent_rate,
                "pitch": teacher_pitch,
                "lang": "en-US",
            })
        if item.get("scenePrompt"):
            add_job({
                "key": f"{iid}__scene",
                "text": item["scenePrompt"],
                "voice": FRIEND_VOICE,
                "rate": friend_rate,
                "pitch": lively_pitch,
                "lang": "en-US",
            })
        if item.get("qaQuestion"):
            add_job({
                "key": f"{iid}__qa_q",
                "text": item["qaQuestion"],
                "voice": TEACHER_VOICE,
                "rate": sent_rate,
                "pitch": teacher_pitch,
                "lang": "en-US",
            })
        if item.get("qaAnswer"):
            add_job({
                "key": f"{iid}__qa_a",
                "text": item["qaAnswer"],
                "voice": FRIEND_VOICE,
                "rate": friend_rate,
                "pitch": lively_pitch,
                "lang": "en-US",
            })
        if kind == "dialogue":
            if item.get("miloSays"):
                add_job({
                    "key": f"{iid}__dlg_q",
                    "text": item["miloSays"],
                    "voice": FRIEND_VOICE,
                    "rate": friend_rate,
                    "pitch": lively_pitch,
                    "lang": "en-US",
                })
            if item.get("bestReply"):
                add_job({
                    "key": f"{iid}__dlg_a",
                    "text": item["bestReply"],
                    "voice": TEACHER_VOICE,
                    "rate": "+2%",
                    "pitch": "+8Hz",
                    "lang": "en-US",
                })
            for idx, d in enumerate(item.get("dialogueDistractors") or []):
                d_txt = d.get("text") if isinstance(d, dict) else str(d)
                if d_txt:
                    add_job({
                        "key": f"{iid}__dlg_d{idx}",
                        "text": d_txt,
                        "voice": TEACHER_VOICE,
                        "rate": "+2%",
                        "pitch": "+8Hz",
                        "lang": "en-US",
                    })
        if kind == "story":
            if item.get("storyText"):
                add_job({
                    "key": f"{iid}__story",
                    "text": item["storyText"],
                    "voice": TEACHER_VOICE,
                    "rate": "-1%",
                    "pitch": "+8Hz",
                    "lang": "en-US",
                })
            if item.get("storyQuestion"):
                add_job({
                    "key": f"{iid}__story_q",
                    "text": item["storyQuestion"],
                    "voice": FRIEND_VOICE,
                    "rate": friend_rate,
                    "pitch": lively_pitch,
                    "lang": "en-US",
                })
            if item.get("storyAnswer"):
                add_job({
                    "key": f"{iid}__story_a",
                    "text": item["storyAnswer"],
                    "voice": FRIEND_VOICE,
                    "rate": friend_rate,
                    "pitch": lively_pitch,
                    "lang": "en-US",
                })
            for idx, w in enumerate(item.get("storyWrongChoices") or []):
                w_txt = w.get("text") if isinstance(w, dict) else str(w)
                if w_txt:
                    add_job({
                        "key": f"{iid}__story_w{idx}",
                        "text": w_txt,
                        "voice": FRIEND_VOICE,
                        "rate": friend_rate,
                        "pitch": lively_pitch,
                        "lang": "en-US",
                    })
        for idx, rc in enumerate(item.get("roleplayChoices") or []):
            rc_txt = rc.get("text") if isinstance(rc, dict) else str(rc)
            if rc_txt:
                add_job({
                    "key": f"{iid}__rp_{idx}",
                    "text": rc_txt,
                    "voice": FRIEND_VOICE,
                    "rate": "+2%",
                    "pitch": "+10Hz",
                    "lang": "en-US",
                })
        for idx, blk in enumerate(item.get("sentenceBlocks") or []):
            blk_txt = (blk.get("text") if isinstance(blk, dict) else str(blk)).strip()
            if blk_txt:
                add_job({
                    "key": f"{iid}__blk_{idx}",
                    "text": blk_txt,
                    "voice": TEACHER_VOICE,
                    "rate": sent_rate,
                    "pitch": teacher_pitch,
                    "lang": "en-US",
                })
        zh_meaning = (item.get("zh") or "").strip()
        if zh_meaning and kind != "story":
            add_job({
                "key": f"{iid}__zh_meaning",
                "text": zh_meaning,
                "voice": ZH_VOICE,
                "rate": ZH_RATE,
                "pitch": ZH_PITCH,
                "lang": "zh-CN",
            })
            add_job({
                "key": f"{iid}__zh_cue",
                "text": f"用英语怎么说：“{zh_meaning}”？",
                "voice": ZH_VOICE,
                "rate": ZH_RATE,
                "pitch": ZH_PITCH,
                "lang": "zh-CN",
            })
            add_job({
                "key": f"{iid}__zh_say",
                "text": f"试着用英语说：“{zh_meaning}”",
                "voice": ZH_VOICE,
                "rate": ZH_RATE,
                "pitch": ZH_PITCH,
                "lang": "zh-CN",
            })
        yn = en_yesno.get(iid)
        if yn and yn.get("en"):
            add_job({
                "key": f"{iid}__isthis",
                "text": yn["en"],
                "voice": FRIEND_VOICE,
                "rate": "+2%",
                "pitch": lively_pitch,
                "lang": "en-US",
            })

    for zj in data.get("zhJobs", []):
        add_job({
            "key": zj["clipKey"],
            "text": zj["text"],
            "voice": ZH_VOICE,
            "rate": ZH_RATE,
            "pitch": ZH_PITCH,
            "lang": "zh-CN",
        })

    for line_id, line in (data.get("textbookLines") or {}).items():
        if not isinstance(line, dict):
            continue
        spk = line.get("speaker", "guide")
        en_txt = (line.get("en") or "").strip()
        zh_txt = (line.get("zh") or "").strip()
        if en_txt:
            is_milo = spk in ("milo", "learner")
            add_job({
                "key": f"tb__{line_id}__en",
                "text": en_txt,
                "voice": FRIEND_VOICE if is_milo else TEACHER_VOICE,
                "rate": "+3%" if spk == "milo" else ("+2%" if spk == "learner" else "+0%"),
                "pitch": "+14Hz" if spk == "milo" else ("+10Hz" if spk == "learner" else "+8Hz"),
                "lang": "en-US",
            })
        if zh_txt:
            add_job({
                "key": f"tb__{line_id}__zh",
                "text": zh_txt,
                "voice": ZH_VOICE,
                "rate": ZH_RATE,
                "pitch": ZH_PITCH,
                "lang": "zh-CN",
            })

    return jobs


def can_reuse(job: dict, old_manifest: dict, force: bool) -> bool:
    if force:
        return False
    out_file = CLIPS_DIR / f"{job['key']}.mp3"
    if not out_file.exists() or out_file.stat().st_size <= 800:
        return False
    prev = old_manifest.get(job["key"])
    if not isinstance(prev, dict):
        return False
    if prev.get("hash") == job["hash"] and prev.get("text") == job["text"]:
        return True
    # Legacy manifest migration: reuse ONLY if exact text matches AND key wasn't affected by old bugs
    if (
        "hash" not in prev
        and prev.get("text") == job["text"]
        and not job["key"].endswith("__isthis")
        and not job["key"].endswith("__ask")
    ):
        return True
    return False


async def synth_one(edge_tts, sem, job, old_manifest, force, total, counter):
    out_file = CLIPS_DIR / f"{job['key']}.mp3"
    if can_reuse(job, old_manifest, force):
        counter["reused"] += 1
        counter["done"] += 1
        return True

    tmp_file = CLIPS_DIR / f".{job['key']}.tmp.mp3"
    async with sem:
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(
                    text=job["text"],
                    voice=job["voice"],
                    rate=job["rate"],
                    pitch=job.get("pitch", "+0Hz"),
                )
                await comm.save(str(tmp_file))
                if tmp_file.exists() and tmp_file.stat().st_size > 400:
                    tmp_file.replace(out_file)
                    counter["generated"] += 1
                    counter["done"] += 1
                    if counter["generated"] % 40 == 0 or counter["done"] == total:
                        print(
                            f"  [{counter['done']}/{total}] generated={counter['generated']} reused={counter['reused']} ({job['key']})",
                            flush=True,
                        )
                    return True
            except Exception as e:
                if attempt == 3:
                    print(f"  WARN failed {job['key']}: {e}", flush=True)
                await asyncio.sleep(0.8 * (attempt + 1))
            finally:
                if tmp_file.exists():
                    try:
                        tmp_file.unlink()
                    except OSError:
                        pass
    return False


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Regenerate all clips unconditionally")
    parser.add_argument("--dry-run", action="store_true", help="Report how many clips would regenerate")
    args = parser.parse_args()

    CLIPS_DIR.mkdir(parents=True, exist_ok=True)
    old_manifest = {}
    if MANIFEST_PATH.exists():
        try:
            old_manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            old_manifest = {}

    data = load_curriculum_via_node()
    jobs = collect_jobs(data)
    to_gen = [j for j in jobs if not can_reuse(j, old_manifest, args.force)]
    print(
        f"Total clips: {len(jobs)} | reuse: {len(jobs) - len(to_gen)} | regenerate: {len(to_gen)}",
        flush=True,
    )
    if args.dry_run:
        return

    import edge_tts

    sem = asyncio.Semaphore(24)
    counter = {"done": 0, "generated": 0, "reused": 0}
    results = await asyncio.gather(
        *(synth_one(edge_tts, sem, j, old_manifest, args.force, len(jobs), counter) for j in jobs)
    )

    failed = [job["key"] for job, ok in zip(jobs, results) if not ok]
    if failed:
        print(f"ERROR: {len(failed)} clips failed to synthesize: {failed[:20]}", file=sys.stderr)
        sys.exit(1)

    manifest = {}
    active_files = set()
    for job in sorted(jobs, key=lambda j: j["key"]):
        fname = f"{job['key']}.mp3"
        active_files.add(fname)
        manifest[job["key"]] = {
            "file": f"audio/clips/{fname}",
            "text": job["text"],
            "lang": job.get("lang", "en-US"),
            "voice": job["voice"],
            "rate": job["rate"],
            "hash": job["hash"],
        }

    # Prune orphaned legacy MP3s that are no longer referenced
    pruned = 0
    for mp3 in CLIPS_DIR.glob("*.mp3"):
        if mp3.name not in active_files:
            mp3.unlink()
            pruned += 1

    tmp_manifest = MANIFEST_PATH.with_suffix(".tmp.json")
    tmp_manifest.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp_manifest.replace(MANIFEST_PATH)
    print(
        f"Done! {len(manifest)}/{len(jobs)} clips verified (generated={counter['generated']}, reused={counter['reused']}, pruned={pruned}).",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
