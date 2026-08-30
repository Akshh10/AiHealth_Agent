# GitHub Release Checklist

Before publishing:

- [ ] Run `npm install`
- [ ] Run `npm run web`
- [ ] Verify the console at `http://localhost:4173`
- [ ] Import a synthetic/sample CSV
- [ ] Import a real local CSV only for local testing
- [ ] Run an investigation mission
- [ ] Verify evidence rows and source references
- [ ] Verify exports
- [ ] If using Claude, test with a local `.env.local` and never commit it
- [ ] Check `git status` for `.env.local`, health exports, and generated files
- [ ] Add screenshots only after the final UI is stable

Recommended first commit:

```bash
git add .
git status
git commit -m "feat: build evidence-grounded health agent"
git push
```
