# Citation & Reference Rules

**Purpose**: Enforce consistent, verifiable citations across all textbook modules
**Scope**: Applies to ALL chapters in Modules 0-1
**Constitutional Basis**: Principle V (Academic Neutrality & Verifiability)

---

## Citation Strategy

### Single Source of Truth
- **ALL citations** stored in `/bibliography.bib` at repository root
- No duplicate bibliography files per module or chapter
- No inline URLs or ad-hoc references (except for rare supplementary web resources)

### Format Standard
**IEEE Style** (mandatory)

**Journal Article**:
```
[1] R. A. Brooks, "Intelligence without representation," Artificial Intelligence, vol. 47, no. 1-3, pp. 139-159, 1991. DOI: 10.1016/0004-3702(91)90053-M
```

**Book**:
```
[2] R. Pfeifer and J. Bongard, How the Body Shapes the Way We Think: A New View of Intelligence. MIT Press, 2006.
```

**Conference Paper**:
```
[3] M. Quigley et al., "ROS: an open-source Robot Operating System," in ICRA Workshop on Open Source Software, vol. 3, no. 3.2, 2009, p. 5.
```

**Web Resource** (with access date):
```
[4] Open Robotics, "ROS 2 Design," 2024. [Online]. Available: https://design.ros2.org/. [Accessed: Dec. 26, 2025].
```

---

## BibTeX Entry Rules

### Required Fields (based on type)

**@article**:
- `author`, `title`, `journal`, `year`, `volume`, `pages`
- `doi` (strongly preferred) OR `url` + `note` with access date

**@book**:
- `author`, `title`, `publisher`, `year`
- `isbn` (optional but recommended)

**@inproceedings** / **@conference**:
- `author`, `title`, `booktitle`, `year`
- `pages`, `doi` (if available)

**@misc** (web resources only):
- `author` (or organization), `title`, `year`, `howpublished`, `note` with access date

### Naming Convention
BibTeX keys use kebab-case with descriptive identifiers:
- Format: `cite-{author-surname}-{key-word-from-title}`
- Examples: `cite-brooks-intelligence-without-representation`, `cite-pfeifer-body-shapes-thinking`, `cite-ros2-design`

### Prohibited
- ❌ Hallucinated citations (no "et al." without full author list in BibTeX)
- ❌ Broken DOIs or URLs (validate before adding)
- ❌ Duplicate entries with different keys
- ❌ Citations without year or author (use "Anonymous" or organization name if needed)

---

## In-Text Citation Rules

### Inline Citation Format
**Bracketed numbers** in IEEE style:

```markdown
Brooks argued that intelligence emerges from embodied interaction [1].
```

**Multiple sources**:
```markdown
Physical AI systems face unique constraints [1, 2, 5].
```

**Range** (if sequential):
```markdown
Embodied intelligence research [1-3] demonstrates...
```

### Citation Placement
- **After claim**: Place citation immediately after the sentence making the claim
- **Before period**: `...constraint [1].` NOT `...constraint. [1]`
- **Cluster related claims**: If paragraph makes multiple claims from same source, cite once at end

### When to Cite (MANDATORY)
✅ **Always cite**:
- Technical claims (latency requirements, system architectures, performance benchmarks)
- Historical facts (when ROS was created, who invented concept X)
- Definitions borrowed from literature (even if paraphrased)
- Theoretical frameworks (behavior-based robotics, embodied cognition)
- Case studies or experimental results

❌ **Do NOT cite**:
- Common knowledge in the field (robots have sensors and actuators)
- Logical reasoning from first principles
- Pedagogical explanations you create
- Examples you invent to illustrate concepts

---

## Reference List Format (End of Chapter)

### Standard Format
Every chapter ends with a **References** section listing all cited works:

```markdown
## References

[1] R. A. Brooks, "Intelligence without representation," *Artificial Intelligence*, vol. 47, no. 1-3, pp. 139-159, 1991. DOI: 10.1016/0004-3702(91)90053-M

[2] R. Pfeifer and J. Bongard, *How the Body Shapes the Way We Think: A New View of Intelligence*. MIT Press, 2006.

[3] Open Robotics, "ROS 2 Design," 2024. [Online]. Available: https://design.ros2.org/. [Accessed: Dec. 26, 2025].
```

### Formatting Rules
- **Italics**: Journal names, book titles (use `*title*` in Markdown)
- **Quotes**: Article/chapter titles use "double quotes"
- **Numbering**: Sequential [1], [2], [3]... matching in-text citations
- **Alphabetization**: NOT required (IEEE uses citation order)
- **DOI links**: Include as `DOI: 10.xxxx/xxxxx` (not full URL)

---

## Workflow for Authors

### Adding a New Citation

1. **Check if citation already exists**:
   ```bash
   grep -i "brooks.*intelligence" /mnt/h/Hackathon/bibliography.bib
   ```

2. **If exists**: Use existing BibTeX key and citation number

3. **If new**: Add to `bibliography.bib`:
   ```bibtex
   @article{cite-new-source,
     author = {Last, First},
     title = {Article Title},
     journal = {Journal Name},
     year = {2024},
     volume = {10},
     pages = {1--20},
     doi = {10.xxxx/xxxxx}
   }
   ```

4. **In chapter**: Reference with next available number:
   ```markdown
   Recent work on Physical AI [5] shows...
   ```

5. **In chapter References section**: Add formatted entry
   ```markdown
   [5] F. Last, "Article Title," *Journal Name*, vol. 10, pp. 1-20, 2024. DOI: 10.xxxx/xxxxx
   ```

### Verification Before Commit
- [ ] All in-text citations `[N]` have corresponding References entries
- [ ] All References entries exist in `bibliography.bib`
- [ ] All DOIs/URLs tested and working
- [ ] No hallucinated author names or titles
- [ ] IEEE format followed exactly

---

## Common Mistakes to Avoid

### ❌ Wrong
```markdown
As mentioned in Brooks' seminal paper on subsumption architecture [1]...

[1] Brooks, R. A. (1991). Intelligence without representation. AI Journal.
```

**Problems**:
- APA style (year in parens), not IEEE
- Missing volume, pages, DOI
- "AI Journal" is not the full name

### ✅ Correct
```markdown
Brooks' subsumption architecture [1] demonstrated...

[1] R. A. Brooks, "Intelligence without representation," *Artificial Intelligence*, vol. 47, no. 1-3, pp. 139-159, 1991. DOI: 10.1016/0004-3702(91)90053-M
```

---

## Enforcement Checkpoints

**During Authoring**:
- Use citation rules from this document
- Validate all citations before marking chapter complete

**During Review** (Constitutional Compliance Check):
- Verify all technical claims cited
- Check IEEE format compliance
- Test all DOIs/URLs

**Automated** (future):
- Script to cross-check in-text citations against bibliography.bib
- DOI validity checker
- Broken link detector

---

**Version**: 1.0.0
**Last Updated**: 2025-12-26
**Status**: Foundational (Phase 2 - BLOCKING)
