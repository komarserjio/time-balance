# 09: Tag lifecycle (kind change, archive, delete)

**What to build:** On the Tags screen a person can change a Tag's kind (only while it has no Sessions), archive or unarchive a Tag that has Sessions, and permanently delete a Tag that has none. Archived Tags sit in a collapsed section, disappear from Home's chips and can't start Sessions, but their Sessions stay in the Session Log and the Balance.

Covers acceptance scenario 9.

**Blocked by:** 08 (Session Log)

**Status:** ready-for-agent

- [ ] Domain: a Tag's kind can change only while it has no Sessions (rule 4). Unit-tested.
- [ ] Domain: a Tag with Sessions can't be deleted, only archived; archive and unarchive are allowed; an Archived tag can't start Sessions but still counts toward the Balance (rule 5). Unit-tested.
- [ ] Domain: a Tag with no Sessions can be deleted permanently (rule 6). Unit-tested.
- [ ] Domain: unarchiving is refused if a non-archived Tag already has the same name, case-insensitive (rule 2). Unit-tested.
- [ ] Tags screen offers kind change only for Tags without Sessions, Archive/Unarchive for Tags with Sessions, and Delete (with confirmation) for Tags without Sessions.
- [ ] Archived Tags are listed in a collapsed section.
- [ ] Archived Tags are not on Home's chip row. Their Sessions still appear in the Log under the Tag's name and still count in the Balance.
- [ ] Scenario 9 passes: changing Gaming's kind after it has Sessions is not allowed; archiving Gaming removes it from Home and keeps its Sessions in the Log and the Balance.
- [ ] Scenario 10, end to end, on a real phone: with Tags, Sessions and a non-zero Balance on the device, the installed app opens in airplane mode with all of them intact, and reloading on any screen gives no 404.
