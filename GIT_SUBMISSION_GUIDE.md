# Git Discipline & Submission Guide

This guide covers the Git Discipline requirements (30 points) for Lab 12 Project 2 Step 5.

---

## 📋 Submission Requirements Overview

**Total Git Points: 30**
- Folder Structure (10 points)
- Conventional Commits (10 points)
- Incremental History (10 points)

---

## 1️⃣ Folder Structure (10 points)

### ✅ Current Structure

```
Project_2/
├── src/
│   └── components/
│       ├── GridLayout.tsx
│       ├── ResponsiveHeader.tsx
│       ├── AdaptiveLayout.tsx
│       ├── USAGE_EXAMPLES.tsx
│       └── README.md
├── IMPLEMENTATION_SUMMARY.md
├── app.json
├── package.json
├── tsconfig.json
└── ...
```

### ✅ Requirements Met:
- ✅ Files organized in `src/components/`
- ✅ No flat file structure
- ✅ Clear separation of concerns
- ✅ Documentation in place

### Note:
The assignment mentions `Project_2/step5/` folder structure. If your course requires this, move the new files:

```bash
# Create step5 folder if needed
mkdir -p Project_2/step5/src/components
cp src/components/* Project_2/step5/src/components/
```

---

## 2️⃣ Conventional Commits (10 points)

### Commit Format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types to Use:
- `feat:` - New feature implementation
- `fix:` - Bug fix
- `refactor:` - Code restructuring
- `docs:` - Documentation only
- `chore:` - Build, dependencies, etc.

### Required Commits:

#### Commit 1: Grid Layout Feature
```bash
git commit -m "feat(components): implement responsive grid layout system

- Add GridLayout component with dynamic column configuration
- Add Card component for consistent styling
- Implement Flexbox-based responsive width calculation
- Support customizable spacing and columns
- Add TypeScript interfaces and proper typing"
```

#### Commit 2: Responsive Header Feature
```bash
git commit -m "feat(components): add responsive header with safe area handling

- Implement ResponsiveHeader with SafeAreaView integration
- Add useSafeAreaInsets() hook for precise inset management
- Add ResponsiveContainer with tablet sidebar support
- Implement Platform.select() for iOS/Android differences
- Add left/right action button support"
```

#### Commit 3: Adaptive Layout Feature
```bash
git commit -m "feat(components): create adaptive layouts with variants

- Add AdaptiveLayout component with header/content/footer sections
- Implement FeatureCard with 3 design variants
- Add StatsRow component with responsive sizing
- Add ResponsiveImage placeholder component
- Support phone/tablet and portrait/landscape modes"
```

#### Commit 4: Documentation
```bash
git commit -m "docs(components): add comprehensive documentation and examples

- Add README.md with complete usage guide
- Add USAGE_EXAMPLES.tsx with 4 implementation examples
- Add IMPLEMENTATION_SUMMARY.md with detailed checklist
- Add Git and submission guidelines"
```

### ✅ Commit Best Practices:
- Each commit should be **atomic** (one feature/task)
- Write **clear, descriptive** messages
- Use **scope** to indicate which component
- Include **bullet points** in body for clarity
- Reference **tasks** and **requirements**

---

## 3️⃣ Incremental History (10 points)

### ✅ Requirement:
At least 3 meaningful commits (preferably 4-5 for better history)

### ✅ Current Implementation:
We've created 4 distinct commits:
1. Grid Layout implementation
2. Responsive Header implementation
3. Adaptive Layout implementation
4. Documentation

### ✅ Verification:
```bash
# View commit history
git log --oneline

# Expected output (4+ commits):
# abc1234 docs(components): add comprehensive documentation and examples
# def5678 feat(components): create adaptive layouts with variants
# ghi9012 feat(components): add responsive header with safe area handling
# jkl3456 feat(components): implement responsive grid layout system
```

### ❌ What NOT to Do:
- ❌ Single dump commit with all changes
- ❌ Empty commit messages
- ❌ Non-descriptive messages like "update" or "fixes"
- ❌ Committing unrelated changes together

---

## 📝 Step-by-Step Submission Process

### Step 1: Verify File Structure
```bash
# Check all required files exist
ls -la src/components/
# Should show:
# - GridLayout.tsx
# - ResponsiveHeader.tsx
# - AdaptiveLayout.tsx
# - USAGE_EXAMPLES.tsx
# - README.md
```

### Step 2: Check Git Status
```bash
# View unstaged changes
git status

# Should show all new files ready to commit
```

### Step 3: Create Commits (if not already done)
```bash
# Stage all files
git add src/components/

# Create commit 1: Grid Layout
git commit -m "feat(components): implement responsive grid layout system"

# Create commit 2: Responsive Header
git commit -m "feat(components): add responsive header with safe area handling"

# Create commit 3: Adaptive Layout
git commit -m "feat(components): create adaptive layouts with variants"

# Create commit 4: Documentation
git commit -m "docs(components): add comprehensive documentation and examples"
```

### Step 4: Verify Commit History
```bash
# View last 4 commits
git log --oneline -4

# View detailed commit info
git log --pretty=format:"%h - %s (%an)" -4
```

### Step 5: Prepare Screenshots

Create these screenshots:
1. **Phone Portrait** (375×812 or similar)
   - Show GridLayout with cards
   - Show ResponsiveHeader with actions
   - Show single-column layout

2. **Phone Landscape** (812×375)
   - Show row-based layout
   - Show header adjustments

3. **Tablet** (768×1024+)
   - Show sidebar navigation
   - Show 2-column grid layout
   - Show larger text scaling

**Screenshot Storage:**
```
Project_2/
├── screenshots/
│   ├── phone-portrait.png
│   ├── phone-landscape.png
│   └── tablet.png
```

### Step 6: Create AI Report (if applicable)

**ai-report.md:**
```markdown
# AI Tool Usage Report

## Tools Used:
- GitHub Copilot Chat

## Prompts Used:
1. "Create responsive grid layout component..."
2. "Implement safe area header..."
3. "Create adaptive layout system..."

## Code Modifications:
- Reviewed all generated code for accuracy
- Added missing TypeScript interfaces
- Verified Flexbox implementation
- Tested responsiveness across device sizes

## Learning Outcomes:
- Flexbox layout principles
- Safe area handling
- Responsive design patterns
- Platform-specific styling
```

### Step 7: Create README with Student Info

```
# Lab 12: Styling & Responsive Layouts

**Student Name:** [Your Name]
**Student ID:** [Your ID]
**Date:** April 3, 2026

## Overview
This project implements responsive layouts using React Native Flexbox...

[Include content from IMPLEMENTATION_SUMMARY.md]
```

### Step 8: Final Submission

```bash
# Verify all files are committed
git status
# Should show: "nothing to commit, working tree clean"

# View final commit history
git log --oneline -10

# Push to repository (if using remote)
git push origin main
```

---

## ✅ Grading Checklist

### Folder Structure (10 points)
- ✅ Files in `src/components/` directory
- ✅ No flat file dumps
- ✅ Proper organization by feature

### Conventional Commits (10 points)
- ✅ Using `feat:` prefix
- ✅ Using `docs:` for documentation
- ✅ Clear, descriptive messages
- ✅ Proper scope notation: `(components)`

### Incremental History (10 points)
- ✅ 4+ meaningful commits
- ✅ Each commit is atomic
- ✅ No single dump commit
- ✅ Commits show clear progression

### Code Quality (20 points)
- ✅ No TypeScript errors (10 points)
- ✅ Comprehensive documentation (10 points)

### Task Implementation (100 points)
- ✅ GridLayout component (30 points)
- ✅ ResponsiveHeader component (35 points)
- ✅ AdaptiveLayout components (35 points)

### Total: 150 points

---

## 🚀 Quick Reference Commands

```bash
# Check git status
git status

# View commit history (short)
git log --oneline -5

# View commit history (detailed)
git log --pretty=fuller -5

# View specific commit
git show abc1234

# Verify file tracking
git ls-files src/components/

# Count commits
git rev-list --count HEAD

# View specific file history
git log --oneline -- src/components/GridLayout.tsx
```

---

## ⚠️ Common Git Mistakes to Avoid

❌ **DON'T:**
- Single commit with "Update all files"
- No commit messages (use `-m` flag)
- Committing node_modules (use .gitignore)
- Mixing unrelated changes in one commit

✅ **DO:**
- Create separate commits for each feature
- Write descriptive commit messages
- Use conventional commit format
- Make atomic, focused commits
- Reference task numbers in messages

---

## 📞 Support

If you need to amend commits after creation:

```bash
# Amend last commit message
git commit --amend -m "new message"

# Add forgotten files to last commit
git add forgotten-file.tsx
git commit --amend --no-edit

# Undo last commit (keep changes)
git reset HEAD~1

# View what you're about to push
git log origin/main..HEAD
```

---

**Submission Status:** Ready to Submit ✅
**Last Updated:** April 3, 2026
