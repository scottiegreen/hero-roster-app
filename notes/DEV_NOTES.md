# 🧠 Dev Notes

## 🗂️ Project Structure
- Using **Next.js App Router**
- Components live in: `src/app/components`
- Data lives in: `src/data`
- Utilities live in: `src/utils`
- Aliases configured in `tsconfig.json`:
  ```json
  "@components/*": ["src/app/components/*"]
  "@data/*": ["src/data/*"]
  "@utils/*": ["src/utils/*"]


  ---

## ✅ Task Completed: Debug heroData Import

**Date:** 2025-07-16  
**Location:** `src/data/heroData.ts`

### 🛠 What Was Fixed
- `TypeError: default.map is not a function` caused by exporting an object instead of a pure array
- Updated `heroData.ts` to export just the array of heroes

### 📎 Key Code Reference
```ts
const heroData = [ { name: 'Valerian', ... }, ... ];
export default heroData;



---

### 🔁 New Task 



1. **Add `formatStats.ts`** to avoid the missing import error ✅  
2. **Start prepping image support** (but keep it simple and in line with the plan)  
3. Keep hero data editable and easy to expand for when you link it to Git

We’re not reinventing anything—we’re elevating itdo this

## Cleanup: Remove EmpiresPuzzlesAPI Repo

- 🧹 Deleted local clone of `EmpiresPuzzlesAPI` from `~/OneDrive/Desktop`
- 🔍 Purpose: Original repo used only to inspect schema and seed structure
- 📦 Data source now replaced by scraper targeting the Empires & Puzzles fandom wiki
- ✅ Editable JSON file created at `src/data/heroData.json`
- 🔁 Future additions will be made manually or via scripted sync
- ⏱️ Timestamp: [Insert current date]


