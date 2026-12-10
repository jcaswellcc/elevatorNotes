# Elevator Field Notes: Starter Vault

**Build 001** | Starter templates for Obsidian

## Setup (5 minutes)
1. Unzip this folder and open it in Obsidian: **Open folder as vault**.
2. Make four folders: `Buildings`, `Units`, `Procedures`, `Controllers`.
3. Move each template file into a `Templates` folder (create it).
4. **Settings → Core plugins → Templates**: turn on, set template folder to `Templates`.
5. On mobile, install Obsidian and sync the vault (Obsidian Sync, iCloud, or Syncthing) so it works offline in the field.

## Using the templates
- New note → **Insert template** (command palette) → pick Building, Unit, Procedure, or Controller Model.
- Name units like `Building Name - Car 1` so they sort together.
- Link with `[[double brackets]]`: Building → Units → Controller → Procedures.

## Suggested workflow
1. Start with one building and one unit you know well.
2. Write each controller model note once, then link units to it.
3. Turn every test or adjustment you repeat into a Procedure note.
4. After a call, add to the unit's Fault History and the building's Visit Log.

## Optional upgrades
- **Dataview plugin**: auto-list every unit in a building or every unit on a controller model, using the frontmatter fields.
- **Tasks plugin**: roll up all open callbacks across buildings into one list.

## Template revision
| Build | Date | Notes |
|-------|------|-------|
| 001 | 2026-11-05 | Initial: Building, Unit, Procedure, Controller Model |
