Read and follow `CLAUDE.md` before changing this project. It is the shared source of project instructions for Codex/ChatGPT and Claude; keep project rules there rather than duplicating them here.

Notion is the master copy of every Markdown file, including this one, in Claude Projects > Project Docs (`collection://438f3e50-5ea3-81b5-bf59-000bbbfe8aa9`), with Project = Earthword and Path = the repository-relative path.

- Before changing the project, sync its docs from Notion using `~/Projects/.notion-sync/SYNC.md`. Use the existing helper on Scott's Mac and the Notion connector for Notion reads and writes. In a cloud session, follow that guide's connector-only procedure.
- Create a new Markdown file's Notion page before writing the local file. Update changed docs in Notion before committing. If Notion is unavailable, report it and leave doc changes uncommitted.
- Use Git and the shared docs to hand work between assistants. Check `git status` before editing and preserve uncommitted work. Scott works with one assistant at a time. Follow the full documentation review and handoff rules in CLAUDE.md before completing a change.
- Keep private integration code and credentials out of this public repository. Work on the shared sync system in the separate Notion Claude Projects repository.
