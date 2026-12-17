# Mum’s road

The kitchen opens when Amal has bound the manuscript and heard Mum begin her account. Select **Sit with Mum** at the downstairs table, **Mum’s road** in the menu, or an available evening from the final home book in the Writing room.

The oven opens the list. Sit with Mum to read, return to a particular exchange from the shelf or move to the notebook. Each evening has twelve moments. At every pause you can ask either question, assemble it from words, type it or simply read on. Reopening a question changes Mum’s answer and the dialogue in your copy. Choosing another answer leaves later moments and completed lines in place.

**Word help** offers selected glosses, a manual step and a reading pace that pauses at punctuation. **Find three words** follows one name, one place and one feeling. **Show meaning** reveals English. The words are draft Arabic. The kitchen is silent.

A line opens after each pair of moments. Reconstruct it, hide the model or type it. Vowel marks are optional when typing. Supplied marks are checked. The notebook can also hold your own paragraph and a sketch. Download those to keep them before closing the room.

## Oasis

| Source | Moment | Second activity | Reading | Copy |
| --- | --- | --- | ---: | ---: |
| MUM-OAS-1 | Flour on my shoulders | Set the step so Khadija can put down her basket without opening the door | 643 | 55 |
| MUM-OAS-2 | The other girl at the well | Place a jar and sack from two opposite points of view | 649 | 47 |
| MUM-OAS-3 | Behind the water | Raise the pool and leave a mark on a drawing sheet | 662 | 49 |
| MUM-OAS-4 | What my mother said at the gate | Reassemble the four remembered sentences in their places | 670 | 49 |
| MUM-OAS-5 | The camel that disliked me | Act the story through written sounds and silences | 671 | 47 |
| MUM-OAS-6 | Two mats apart | Retrace three taps and place the fourth pebble in a palm | 662 | 46 |

## Library

| Source | Moment | Second activity | Reading | Copy |
| --- | --- | --- | ---: | ---: |
| MUM-LIB-1 | Ink | Lift and replace bread crumbs to turn ink into bread or news | 660 | 48 |
| MUM-LIB-2 | Please lower your voice | Deliver lunch requests to the right places, observing the different rules in the hall and the tea room | 683 | 48 |
| MUM-LIB-3 | The book with a camel on it | Change a vowel, then match each reading with evidence | 675 | 50 |
| MUM-LIB-4 | Notes in the margin | Reconcile two accounts of the porter’s work with strokes and circles | 696 | 47 |
| MUM-LIB-5 | What I did not tell her | Divide the work as the two friends did on either side of a ledger | 704 | 49 |
| MUM-LIB-6 | Names for the stars | Read a sheet of pinholes, put the lights in place and sketch the view | 685 | 48 |

The two women first speak at the Library. The bread, Huda’s tally of warnings and the first little camel leave room for other witnesses. The borrowed book is still upstairs. No inventory item moves. The stars’ names are private jokes about household things. Local references include 03-Library and the WIT rows of 11-List-1-story.

The writing brief comes from the local RETURN files, particularly 01-Continuity, 02-Oasis, 10-After-the-manuscript, 11-List-1-story and the MUM section in 11-Time-evidence. This is original prose. The well girl is understood here to be Sakina. The two girls first speak at the Library. Mum draws her flour sack and retraces the embroidered wheat, which outlasts the faint outline. The gate account stands alongside a future recollection from Jaddah. The camel’s kneeling, Sakina’s report and Rashid’s denial remain separate.

The counts above are Arabic words. The read count uses only the uninterrupted common narrative. It excludes questions, replies, alternate routes, duplicate sentences, exercises, English and interface text. The six notebook lines give the copy count. The activities are optional. There is no timing, proficiency or completion credit for rereading. No voice recordings were created.

## Storage and checks

`gogo-revamp:mums-road-v1` stores an active story ID and one record per visited story. Each has a moment number, up to twelve answer indexes and a six-bit field for completed lines. The archive checker imports no text or artwork. An unrecognised save remains untouched. Private paragraphs, keyboard attempts and drawings live in the open room only. The optional local text file contains passages reached, the chosen dialogue, completed lines and any personal paragraph. Sketches download separately as PNG files.

From the project root, run these checks sequentially. The audit reads a local copy of the source list. It checks each story against the source ID, region, Writing room recollection and Arabic text rules. A human language review is still needed.

```sh
nice -n 15 node scripts/revamp/mumsRoad/audit.mjs ~/Downloads/RETURN/11-List-1-story.tsv
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/mumsRoad src/revamp/writers --maxWorkers=1
```

The local browser proof in `scripts/revamp/mumsRoad/play.mjs` uses the project's silent Firefox wrapper and a disposable local profile on port 3153. It supplies the completed home commission and story gates as fixtures. All the kitchen answers, notebook and drawing actions use the interface.
