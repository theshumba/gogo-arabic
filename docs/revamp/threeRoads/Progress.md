# Three roads

After binding the manuscript, choose *Three roads* in the pause menu or approach an object listed in `src/revamp/threeRoads/sites.js`. Each road begins separately. Later stops on that road require finishing the previous stop. Only the places listed by `ids` in `archive.js` open in this version.

| Source ID | World and object | Captioned Arabic | Further reading | Replies | Guided writing | Last task |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| ROA-TRD-1 | Oasis bakery, bread | 928 | 517 | 24 | 66 | Price a pair of loaves, let Hassan decide and close the account |
| ROA-TRD-2 | Marketplace order desk, requests | 922 | 561 | 24 | 68 | Confirm the delivery, correct the knot and honour Sanaa’s payment |
| ROA-TRD-3 | Mountain arrival, woodpile | 955 | 580 | 24 | 67 | Separate loaf and label, weigh the evidence of Rida’s earlier act |
| ROA-TRD-4 | Farmland workshop court, order board | 952 | 580 | 24 | 75 | Load carts and settle a quantity, a share, a place and a date |
| ROA-TRD-5 | Harbour quay, thread stall | 951 | 578 | 24 | 70 | Keep a promise under interruption and agree the price and deadline |
| ROA-TRD-6 | Palace consultation court, council hall | 960 | 595 | 24 | 70 | State the merchant’s case before explaining your choice and making amends |
| ROA-TEA-1 | Palace audience court, teachers’ room | 917 | 534 | 24 | 71 | Turn the page with a child, offer places that reflect earlier care for Yahya and Layla |
| ROA-TEA-2 | Palace consultation court, session notice | 907 | 570 | 24 | 75 | Turn to look from another person’s end of the table, then guide a child in Arabic |
| ROA-TEA-3 | Harbour quay, two Laylas | 927 | 604 | 24 | 72 | Pass the ladle, link two witnesses’ evidence and protect a private family answer |
| ROA-TEA-4 | Library script class, practice desk | 938 | 619 | 24 | 73 | Follow case vowels to find who thanks whom, then help Farah teach a clerk before the tea cools |
| ROA-TEA-5 | Marketplace, parcel | 940 | 595 | 24 | 70 | Correct forty separate lines with their readers, then catch the mistake on the original |
| ROA-TEA-6 | Farmland school bell | 938 | 556 | 24 | 69 | Agree a fair test and explain the result to a parent, then offer a private seat to the first reader |
| ROA-TRV-1 | Oasis, souk fountain | 932 | 579 | 24 | 71 | Sort eight letters and restore three addresses, including Nabil’s, then answer for what you saw at the fountain |
| ROA-TRV-2 | Camp, chart table | 945 | 585 | 24 | 73 | Reconcile five strangers’ reports about the route to a well with two names and one bucket |
| ROA-TRV-3 | Camp, record tent | 953 | 570 | 24 | 74 | Agree three signs with Labib, practise leading or replying, then clear your name in the village register |
| ROA-TRV-4 | Coast departure quay, gangway | 924 | 585 | 24 | 68 | Relay orders to Bassam by sorting lamp and slate, then give Zaki credit for reading them back |
| ROA-TRV-5 | Farmland square, trough | 908 | 596 | 24 | 73 | Compare two measures of water and deliver a message in public without breaking the seals |
| ROA-TRV-6 | Palace address desk, desk | 929 | 580 | 24 | 70 | Take the letter to Sakina and her reply beyond the map, then tell her sister the story under five interruptions |

Source plan from RETURN 10, List 1 ROA and 11 Time evidence. Every stop has six scenes. Read three leaves, try a physical or language task, make four replies, then assemble or type a note. Looking back leaves the current step and the recorded choices intact. The last test and its options are extra. Each dialogue count includes only the common script for that stop. None of these counts measure listening time. The Arabic is an original draft pending human review. There is no new recording.

Each of the forty worksheets has its own reader, line and pair of possible subjects. Completing one fills the corresponding place on one of two lines above the market. Reopen the scene to see both the original lines and your corrections. In Farmland, choosing which side of Zubayr’s gate to take changes the next interactive exercise. Yahya may draw the sign or use the bench if he met you at the spring.

On the courier’s road the journal can carry Siham’s chart and the old report about the fountain. The two marks, a circle and a question are an agreement with Labib for a particular day. These are invented for two characters who ask one another what they prefer. They aren’t meant to teach sign language.

On the night ship, read each message once and cover it. Use a chalk copy to check uncertain orders. One or two lines on Bassam’s lamp send mail to one of two villages. They are a family’s sorting game, unrelated to sailing a ship. The slate handles quantities, times and questions. Your progress in the episode saves when you hand over each slate.

At the two gates, a choice changes who starts the well demonstration. Bring water to both ends of the bridge in different sized buckets, measure each amount in stones, then put the exact wording back on the board. At the door beyond the maps, answer five interruptions with prepared lines or write, compare and revise a personal account. A downloadable plain text conversation stays on the player’s device. Leaving the task discards the transcript. The game checks the choice of meanings, never the quality of original prose. That extra writing is excluded from the totals above. The names and domestic details around the old letter are a new adaptation of RETURN 01 and 10, including a thread remembered in Mum’s Camp evening.

The portable record `gogo-revamp:three-roads-v1` holds the active subject and each stop’s cursor, valid choices and last task answers. For a job with a changing ending it also keeps the journal decision index on first reading, or a mark for no prior encounter. The player can finish a previous thread later without rewriting the ending of this one. In the middle of a group of corrections the record also holds a single count, from one up to the number of papers at that table. It never stores the typed line. Only decisions that actually appear in the local story journal can return as memories.

For a local rehearsal run `scripts/revamp/threeRoads/audit.mjs` with the private List 1 TSV as its only argument. Run `play.mjs` against a local play server in a disposable muted Firefox. The existing trial fixture supplies the prerequisite last page. `GOGO_THREE_IDS` can select a comma-separated group. A later start uses an in-memory rehearsal of its earlier stops. Set `GOGO_THREE_OASIS=01` to revisit the shared first line with Yahya and turned books with Layla. The two invitations return independently. Set `GOGO_THREE_MARKET=110` to exercise the Rida handout, the sacks correction and the private refund in sequence. `GOGO_THREE_SCHOOL=0110` tests Sami, both Laylas and the vowel lesson with earlier choices on file. `GOGO_THREE_FIRST=1` chooses the first of two accepted replies and takes the other part in the gate rehearsal. `GOGO_THREE_RAIN=0` recalls the four reports at the fountain and the little arrow on Siham’s chart. Set it to 1 for wet shoes and the sketch. In the later towns this also switches between two memories of Zaki on the quay, and the choice between ink and bread on the Library roof. `stills.mjs` recreates the pixel studies and their object inventories outside the repository.
