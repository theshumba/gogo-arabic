from pathlib import Path
import json
campaign = [
 ('oasis_village','Oasis','Letters and greetings', ['home and greetings','counting by ear','position and clarification','prices and politeness','reading vowelled words','directions and journey'],[
  ('palm_village','Palm Village','Help Mum and Fatima reopen the morning bread route','home-bedroom|home-downstairs|village-square|pond-edge|back-lanes|noor-home|salma-home|hassan-home|fatima-bakery'),
  ('palm_groves','Palm Groves','Coordinate a harvest and redirect water before sharing the dates','grove-entry|grove-path|date-farm|irrigation-channel|grove-shelter|farmer-hut|date-storehouse'),
  ('spring','The Spring','Find the missing water route by listening to descriptions and comparing landmarks','spring-pool|waterfall-ledge|reed-banks|waterfall-cave-entry|waterfall-cave-pool'),
  ('souk','The Souk','Agree prices and quantities, then help neighbouring traders work together','fountain-lane|produce-lane|makers-lane|caravanserai-yard|spice-shop|weaver-workshop|smith-workshop|souk-bakery|travellers-inn'),
  ('scholars_quarter',"Scholars' Quarter",'Read the town records and connect their words to places already visited','mosque-courtyard|school-garden|kuttab|ibrahim-library|scholar-house|writing-room'),
  ('caravan_road','Caravan Road','Plan the caravan departure and prove the language needed for the road','dune-route-west|dune-route-east|camel-pens|old-fort-ruins|library-border|traveller-tent|caravan-tent|fort-cellar'),
 ]),
 ('ancient_library','Ancient Library','Reading and the script',['joining shapes','vowels and shadda','this and that','agreement and description','clarification while reading','reading a short account'],[
  ('entrance','The Reading Courtyard','Match a spoken request to the correct reading room','entrance-court|reader-lane|welcome-room|bookstall|tea-room|courier-desk'),
  ('binders','The Binders','Restore the order of a damaged book without guessing its missing text','binders-yard|paper-lane|binding-workshop|paper-store|drying-room|binder-home'),
  ('catalogue','The Catalogue','Describe books precisely enough to reunite them with their readers','catalogue-hall|shelf-crossing|index-room|copy-desk|quiet-study|cataloguer-home'),
  ('script','The Script School','Help two learners distinguish similar spellings in a useful note','school-court|practice-garden|script-class|vowel-room|letter-workshop|teacher-home'),
  ('observatory','The Observatory Archive','Read and compare observations, with interpretation distinguished from fact','observatory-court|roof-stairs|observation-roof|record-room|instrument-workshop|reader-lodging'),
  ('archives','The Restricted Archive','Resolve conflicting accounts and return an accurately described record','archive-gate|archive-gallery|source-room|conservation-room|scholar-study|market-road'),
 ]),
 ('desert_marketplace','Desert Marketplace','Numbers, prices and buying',['quantities','money and prices','question words','present verbs','requests and alternatives','negotiation and agreement'],[
  ('arrival','The Caravan Market','Sort mixed consignments by asking who each order belongs to','arrival-yard|cart-road|weigh-house|order-desk|caravanserai|trader-home'),
  ('provisions','The Provision Lanes','Compare food quantities and substitute for unavailable stock','produce-square|bread-lane|grocer-shop|grain-store|kitchen|provisioner-home'),
  ('crafts','The Makers','Specify a repair clearly enough for a maker to carry it out','makers-court|workshop-lane|pottery|metalwork|textiles|maker-home'),
  ('exchange','The Exchange','Resolve a mistaken bill and explain the corrected amount','exchange-plaza|ledger-lane|exchange-house|account-room|shared-counter|accountant-home'),
  ('night_market','The Evening Market','Find an alternative meeting place when plans change','evening-square|lantern-lane|coffee-room|story-room|inn-court|guest-room'),
  ('agreement','The Trade Council','Mediate a fair delivery agreement with clear conditions','council-court|trade-road|council-room|contract-room|warehouse|farmland-road'),
 ]),
 ('farmland','Farmland','Nature and everyday verbs',['daily actions','instructions','seasons','roots and word families','sequencing work','explaining a routine'],[
  ('village','The Farm Village','Follow a daily routine and explain which task needs doing next','farm-square|field-lane|farmhouse|shared-kitchen|tool-shed|neighbour-home'),
  ('water','The Waterworks','Give instructions that put irrigation in the correct order','canal-junction|channel-route|sluice-house|pump-store|water-garden|caretaker-home'),
  ('orchard','The Orchard','Choose suitable produce and explain the differences','orchard-gate|fruit-path|sorting-yard|fruit-store|preserving-kitchen|orchard-home'),
  ('animals','The Animal Keepers','Report a simple animal-care problem and follow a response','keepers-yard|pasture-route|feed-store|stable|care-room|keeper-home'),
  ('workshops','The Farm Workshops','Coordinate tools and ingredients through an instruction exchange','workshop-court|mill-route|mill|joinery|seed-store|apprentice-home'),
  ('harvest','The Harvest Gathering','Explain the harvest plan and share work without missing a step','harvest-green|field-route|assembly-barn|communal-kitchen|seed-library|camp-road'),
 ]),
 ('bedouin_camp','Bedouin Camp','Poetry and description',['describing people','describing places','comparisons','possessive constructions','following an oral account','retelling and clarification'],[
  ('welcome','The Welcome Tents','Describe yourself and learn how the camp helps visitors','welcome-circle|tent-lane|host-tent|guest-tent|supply-tent|meeting-shelter'),
  ('herds','The Herd Routes','Locate a group by describing marks and position','herd-gate|grazing-route|keepers-tent|feed-shelter|water-stop|rest-tent'),
  ('weavers','The Weavers','Agree a pattern by comparing materials and describing it','weavers-court|dyers-lane|weaving-tent|dye-store|cloth-shelter|weaver-tent'),
  ('stories','The Story Circle','Compare recollections without presenting an invented quotation as a source','story-circle|memory-path|storyteller-tent|record-tent|guest-shelter|quiet-tent'),
  ('stars','The Star Watch','Describe a route using a changing set of landmarks','watch-ground|ridge-route|observation-shelter|chart-tent|traveller-stop|guide-tent'),
  ('departure','The Departure Circle','Retell a shared journey and agree how the caravan will continue','departure-circle|packing-route|council-tent|map-tent|caravan-store|mountain-road'),
 ]),
 ('mountain_village','Mountain Village','Body, health and weather',['weather','body and feelings','asking for help','simple problems','future plans','planning around conditions'],[
  ('arrival','The Mountain Steps','Describe the weather and choose a suitable meeting point','step-square|climb-route|welcome-house|guest-lodge|supply-shop|watch-room'),
  ('healers','The Healers','Explain a simple problem and ask for repetition when needed','healer-court|herb-route|consultation-room|herb-store|rest-room|healer-home'),
  ('terraces','The Terraces','Plan tomorrow’s work around an observable weather change','terrace-green|terrace-route|seed-room|weather-shelter|garden-house|grower-home'),
  ('shelters','The Shelters','Ask for help and make a practical plan for visitors','shelter-square|ridge-path|guest-shelter|supply-room|rescue-workshop|keeper-home'),
  ('weather','The Weather Watch','Compare reports and explain which plan depends on them','watch-court|high-path|watch-house|record-room|signal-workshop|observer-home'),
  ('council','The Mountain Council','Agree a safe future journey and state what will happen first','council-square|pass-route|council-room|map-room|traveller-lodge|port-road'),
 ]),
 ('coastal_port','Coastal Port','Travel, directions and the past',['directions','time and dates','travel requests','past-tense accounts','recounting a problem','planning a journey'],[
  ('arrival','The Harbour Arrival','Find a person and explain when you arrived','arrival-quay|quay-road|arrival-office|sailor-lodge|supply-counter|porter-home'),
  ('deliveries','The Delivery Docks','Explain where a delivery went and what happened on its way','delivery-quay|warehouse-lane|cargo-store|dispatch-office|repair-shed|dockworker-home'),
  ('boatworks','The Boatworks','Recount a repair and compare it with the next job','boatworks-yard|slipway-route|boat-workshop|rope-house|timber-store|builder-home'),
  ('islets','The Nearby Islets','Ask directions, find a landmark and report the route back','ferry-stop|islet-path|watch-shelter|fisher-house|store-shelter|ferry-cabin'),
  ('records','The Port Records','Resolve an arrival-date discrepancy using short past accounts','records-court|office-lane|logbook-room|ticket-office|chart-room|clerk-home'),
  ('voyage','The Voyage Council','Tell what happened and arrange a journey with clear dates','departure-quay|boarding-route|council-room|captain-cabin|departure-office|palace-road'),
 ]),
 ('royal_palace','Royal Palace','Formal and Classical Arabic',['formal greetings','formal requests','letters','careful word endings','reading a longer passage','formal audience and account'],[
  ('arrival','The Palace Arrival','State your purpose politely and clarify an appointment','arrival-court|palace-lane|welcome-room|guest-house|appointment-office|guard-room'),
  ('gardens','The Palace Gardens','Explain a shared plan using a more formal register','garden-court|water-path|garden-pavilion|keeper-room|seed-room|visitor-shelter'),
  ('letters','The Letter Office','Compose a clear request with an appropriate opening and ending','letter-court|office-passage|letter-room|copy-room|delivery-room|scribe-study'),
  ('library','The Palace Library','Read a sourced passage and distinguish its words from your explanation','library-court|reading-passage|source-room|manuscript-room|teacher-study|quiet-room'),
  ('council','The Council Rooms','Compare proposals, clarify disagreement and agree the next action','council-court|assembly-passage|small-council|petition-room|record-room|waiting-room'),
  ('audience','The Final Audience','Assemble the eight pages, explain the journey and return to a continuing world','audience-court|return-garden|audience-hall|manuscript-room|teachers-room|homeward-stop'),
 ]),
]
expansions = [
 ('baghdad','Baghdad','Explain how two readers interpret a record differently','reading-court|catalogue-room|translation-workshop|observation-roof|exchange-yard'),
 ('cordoba','Cordoba','Describe a courtyard design and agree a restoration proposal','courtyard|drawing-room|makers-workshop|water-garden|reading-room'),
 ('timbuktu','Timbuktu','Arrange a careful manuscript journey and explain its chain of custody','caravan-court|copy-room|book-store|traveller-lodge|reading-house'),
 ('damascus','Damascus','Compare workshop specifications and clarify a misunderstood commission','makers-square|textile-room|metal-workshop|ledger-house|meeting-garden'),
 ('cairo','Cairo','Find the correct record by asking precise follow-up questions','record-court|catalogue-room|copy-workshop|river-stop|reading-room'),
 ('fez','Fez','Explain a sequence of craft work and negotiate its conditions','makers-court|materials-store|workshop|school-room|shared-garden'),
 ('samarkand','Samarkand','Combine observation notes into a clearly qualified explanation','observation-court|instrument-workshop|record-room|chart-roof|traveller-house'),
 ('granada','Granada','Describe water routes and mediate competing garden plans','water-court|garden-path|plan-room|makers-workshop|meeting-pavilion'),
 ('star_oasis','Star Oasis','Navigate using described landmarks and ask for clarification','watch-court|night-route|chart-tent|water-stop|ridge-shelter'),
 ('mountain_of_words','Mountain of Words','Use related roots in different situations to explain an ascent','trail-court|root-gallery|climb-route|word-workshop|summit-shelter'),
 ('sea_of_ink','Sea of Ink','Read and write instructions that link several islands','departure-quay|letter-workshop|reading-islet|chart-room|arrival-quay'),
 ('forest_of_tales','Forest of Tales','Compare different accounts and retell their common events','story-clearing|forest-route|record-house|listening-shelter|return-garden'),
 ('desert_of_silence','Desert of Silence','Read signs and produce directions when the usual guide is absent','entry-stop|sign-route|shelter|map-room|return-stop'),
 ('merchants_island',"Merchants' Island",'Negotiate a shared commission with changing quantities and dates','arrival-quay|market-square|contract-room|supply-store|departure-office'),
 ('fortress_of_secrets','Fortress of Secrets','Solve an inscription puzzle by explaining evidence rather than guessing','gate-court|clue-gallery|record-room|workshop|answer-court'),
 ('garden_of_spirits','Garden of Remembered Stories','Describe plants and preserve the stories people associate with them','entry-garden|water-path|seed-library|story-room|return-pavilion'),
]
worlds=[]; edges=[]; story=[]; maps=[]
for index,(wid,name,theme,skills,districts) in enumerate(campaign):
 dids=[]
 for j,(short,label,purpose,places) in enumerate(districts):
  did=f'{wid}:{short}';dids.append(did); ids=[f'{did}:{p}' for p in places.split('|')]
  for k,mid in enumerate(ids):
   maps.append({'id':mid,'zoneId':wid,'districtId':did,'purpose':purpose if k==0 else f'Support {purpose[0].lower()+purpose[1:]} at {places.split("|")[k].replace("-"," ")}', 'status':'planned'})
   if k: edges.append({'from':ids[0],'to':mid,'return':True,'kind':'local-door-or-path','safeEntry':'required-before-playable'})
  if j: edges.append({'from':f'{wid}:{districts[j-1][0]}:{districts[j-1][3].split("|")[0]}','to':ids[0],'normalRequires':f'{wid}:{districts[j-1][0]}:trial','demoRequires':'built-and-safe','return':True})
  story.append({'id':did+':trial','zoneId':wid,'districtId':did,'requires':[did+':story',did+':taught',did+':strong'],'normalRule':{'allTaught':True,'strongPercent':97,'perfectAnswers':True,'calmMode':True},'demoConsequence':{'record':did+':demo-trial','open':f'{wid}:{districts[j+1][0]}' if j+1<len(districts) else f'{wid}:master-scholar'},'status':'planned'})
  story.append({'id':did+':story','zoneId':wid,'purpose':purpose,'arabicTask':skills[j],'wordBudget':16 if index==0 and j==0 else (24 if index==0 and j==5 else 20),'languageReview':'pending','status':'planned'})
 master=f'{wid}:master-scholar'
 story.append({'id':master,'requires':[d+':trial' for d in dids],'consequence':{'page':index+1,'nextWorld':campaign[index+1][0] if index<7 else None,'ending':index==7},'demoCompletionDistinct':True,'status':'planned'})
 worlds.append({'id':wid,'name':name,'kind':'campaign','curriculumSource':'docs/LEARNING-JOURNEY.md','theme':theme,'wordBudget':140 if wid in ('mountain_village','coastal_port','royal_palace') else 120,'wordBudgetBasis':'New distinct campaign definitions introduced in this world; familiar regional reuses are counted separately.','recurringPeopleTarget':32,'districtIds':dids,'masterScholarId':master,'status':'planned'})
 if wid in ('mountain_village','coastal_port','royal_palace'):
  worlds[-1]['wordBudgetAdjustment']='Within the approved 100 to 150 range. The earlier 120-word study totals counted reuses and could not establish 800 distinct campaign words. Purposeful phrase, verb and contextual studies must supply the new definitions; no trial bank or actual registered word count changes through this plan.'
 if index: edges.append({'from':worlds[index-1]['id'],'to':wid,'normalRequires':worlds[index-1]['masterScholarId'],'demoRequires':'built-and-safe','return':True,'kind':'world-connection'})
# The approved letter journey explicitly allows Groves and Spring in either order.
# Both branches begin after Palm Village; the later Souk follows both trials.
branch_join = 'oasis_village:groves-and-spring'
for edge in edges:
 if edge.get('to') == 'oasis_village:spring:spring-pool':
  edge['from'] = 'oasis_village:palm_groves:irrigation-channel'
  edge['normalRequires'] = 'oasis_village:palm_village:trial'
  edge['source'] = 'docs/LEARNING-JOURNEY.md#the-letter-path-through-the-oasis'
 if edge.get('to') == 'oasis_village:souk:fountain-lane':edge['normalRequires'] = branch_join
story.append({'id':branch_join,'requires':['oasis_village:palm_groves:trial','oasis_village:spring:trial'],'consequence':{'open':'oasis_village:souk'},'source':'docs/WORLD-STRUCTURE.md and docs/LEARNING-JOURNEY.md','status':'planned'})
for index,(wid,name,arc,places) in enumerate(expansions):
 ids=[f'{wid}:{p}' for p in places.split('|')]
 for k,mid in enumerate(ids):
  maps.append({'id':mid,'zoneId':wid,'purpose':arc if k==0 else f'{places.split("|")[k].replace("-"," ")}: {arc}','status':'planned'})
  if k:edges.append({'from':ids[0],'to':mid,'return':True,'kind':'local-door-or-path','safeEntry':'required-before-playable'})
 anchor=['ancient_library','desert_marketplace','oasis_village','desert_marketplace','coastal_port','desert_marketplace','bedouin_camp','royal_palace','oasis_village','mountain_village','coastal_port','bedouin_camp','bedouin_camp','coastal_port','royal_palace','farmland'][index]
 edges.append({'from':anchor,'to':wid,'return':True,'kind':'post-story-journey','normalRequires':'campaign:ending','demoRequires':'built-and-safe'})
 worlds.append({'id':wid,'name':name,'kind':'post-story','questArc':arc,'mapIds':ids,'teachingRegister':'fusha','historicalPeriod':'requires-primary-source' if index<8 else 'fictional','historicalClaimsReview':'pending' if index<8 else 'not-applicable','noDeityCharacters':True,'status':'planned'})
 story.append({'id':wid+':arc','purpose':arc,'requires':['campaign:ending'],'languageReview':'pending','status':'planned'})
# Replace the generic bedroom hub with the actual opening doors and town paths.
palm='oasis_village:palm_village:'; grove='oasis_village:palm_groves:'
edges=[e for e in edges if not e['from'].startswith(palm) and not (e['from'].startswith(grove) and e['to'].startswith(grove))]
for start,end in [('home-bedroom','home-downstairs'),('home-downstairs','village-square'),('village-square','pond-edge'),('village-square','back-lanes'),('back-lanes','noor-home'),('back-lanes','salma-home'),('village-square','hassan-home'),('village-square','fatima-bakery')]:
 edge={'from':palm+start,'to':palm+end,'return':True,'kind':'door' if end in ['home-downstairs','village-square','noor-home','salma-home','hassan-home','fatima-bakery'] else 'path','safeEntry':'required-before-playable'}
 if end in ['back-lanes','pond-edge','noor-home','salma-home','hassan-home']:edge['normalRequires']='opening:bread-delivered'
 edges.append(edge)
for start,end in [('grove-path','grove-entry'),('grove-entry','date-farm'),('grove-entry','irrigation-channel'),('date-farm','grove-shelter'),('grove-entry','farmer-hut'),('grove-entry','date-storehouse')]:
 edges.append({'from':grove+start,'to':grove+end,'return':True,'kind':'local-door-or-path','safeEntry':'required-before-playable'})
for start in ['village-square','back-lanes']:
 edges.append({'from':palm+start,'to':grove+'grove-path','normalRequires':'oasis_village:palm_village:trial','demoRequires':'built-and-safe','return':True,'kind':'path'})
built={palm+place for place in ['home-bedroom','home-downstairs','village-square','fatima-bakery','back-lanes','pond-edge','noor-home','salma-home','hassan-home']} | {grove+place for place in ['grove-path','grove-entry','irrigation-channel','date-farm','grove-shelter','farmer-hut','date-storehouse']}
# Source-present planned links are replaced by the actual connected native portals.
placements = json.loads(Path('public/assets/opening/placements.json').read_text())['maps']
built = {m['mapId'] for m in placements.values()}
edges = [e for e in edges if not (e['from'] in built and e['to'] in built)]
for m in placements.values():
 for item in m['interactions']:
  warp = item.get('warp')
  if not warp: continue
  edge = {'from': m['mapId'], 'to': placements[warp['to']]['mapId'], 'kind': 'native-door-or-path', 'portal': item['id'], 'arrival': {'x': warp['x'], 'y': warp['y'], 'dir': warp['dir']}, 'safeEntry': 'shared-native-placement-validated', 'source': 'src/data/opening/placements.js', 'demoRequires': 'built-and-safe'}
  if item.get('requiresMasterPage'): edge['nativePageRequired'] = item['requiresMasterPage']
  if item.get('gate'): edge['nativeFactRequired'] = item['gate']
  if item.get('requires'):
   edge['nativeFactsRequired'] = item['requires']
   if item['requires'] == ['grovesPassed','springPassed']: edge['normalRequires'] = branch_join
  edges.append(edge)
for entry in maps:
 if entry['id'] in built:entry['status']='native-connected-intermediate';entry['sceneReview']='new-placement-review-pending';entry['languageReview']='pending'
for edge in edges:
 if edge['from'] in built and edge['to'] in built:edge['safeEntry']='see-actual-native-portals';edge['source']='src/data/opening/placements.js'
# The native trials and first two scholars are intermediate implementations, not reviewed full worlds.
trial_facts={'oasis_village:palm_village':'roadOpen','oasis_village:palm_groves':'grovesPassed','oasis_village:spring':'springPassed','oasis_village:souk':'soukPassed','oasis_village:scholars_quarter':'scholarsPassed','oasis_village:caravan_road':'caravanPassed','ancient_library:entrance':'libraryEntrancePassed','ancient_library:binders':'bindersPassed','ancient_library:catalogue':'cataloguePassed','ancient_library:script':'scriptPassed','ancient_library:observatory':'observatoryPassed','ancient_library:archives':'archivesPassed','desert_marketplace:arrival':'marketArrivalPassed','desert_marketplace:provisions':'provisionsPassed','desert_marketplace:crafts':'makersPassed','desert_marketplace:exchange':'exchangePassed','desert_marketplace:night_market':'eveningPassed','desert_marketplace:agreement':'councilPassed'}
for node in story:
 if node['id'].endswith(':trial') and node.get('districtId') in trial_facts:
  node.update(status='native-connected-intermediate', nativeFact=trial_facts[node['districtId']], nativeSource='src/data/oasis/districtTrials.js', languageReview='pending')
 if node['id'] in ['oasis_village:master-scholar','ancient_library:master-scholar']:
  oasis=node['id'].startswith('oasis_village:')
  node.update(status='native-connected-intermediate',nativeScholar='Nabil' if oasis else 'Ilyas',nativeTrial='oasisMaster' if oasis else 'libraryMaster',currentConnectedWords=85 if oasis else 120,nativeSource='src/data/oasis/districtTrials.js',languageReview='pending',regionalStoryComplete=False,nextWorldNativeConnected=True)
for node in story:
 if node['id']=='desert_marketplace:master-scholar':
  node.update(status='native-connected-intermediate',nativeScholar='Tahir',nativeTrial='marketMaster',currentConnectedWords=120,nativeSource='src/data/oasis/districtTrials.js',languageReview='pending',regionalStoryComplete=False,nextWorldNativeConnected=False)
story.append({'id':'campaign:ending','requires':[f'{w[0]}:master-scholar' for w in campaign],'consequence':['assembled-manuscript','teachers-return','continuing-home-and-work','post-story-journeys'],'status':'planned'})
assert len(worlds)==24 and len({w['id'] for w in worlds})==24
assert len([n for n in story if n['id'].endswith(':trial')])==48
assert len([n for n in story if n['id'].endswith(':master-scholar')])==8
spring_entry = next(e for e in edges if e['from']=='oasis_village:palm_groves:irrigation-channel' and e['to']=='oasis_village:spring:spring-pool')
assert spring_entry.get('nativeFactRequired') == 'roadOpen'
assert all(e.get('nativeFactRequired') not in ['grovesPassed','channelRepaired'] for e in edges if e['to']=='oasis_village:spring:spring-pool')
souk_entries = [e for e in edges if e.get('normalRequires') == branch_join and e.get('kind') == 'native-door-or-path']
assert len(souk_entries) == 2 and all(e['nativeFactsRequired'] == ['grovesPassed','springPassed'] for e in souk_entries)
assert len(maps)==len({m['id'] for m in maps})
assert all(30 <= sum(m['zoneId']==w[0] for m in maps) <= 45 for w in campaign)
assert all(4 <= sum(m['zoneId']==w[0] for m in maps) <= 6 for w in expansions)
out={'authority':'Authored build plan, not playable or reviewed content. Existing save IDs remain intact until an explicit migration is implemented.','counts':{'campaignWorlds':8,'districts':48,'campaignMaps':296,'postStoryDestinations':16,'postStoryMaps':80,'totalMaps':376,'plannedCampaignWords':960,'humanReviewedWords':0},'worlds':worlds,'maps':maps,'routes':edges,'storyDependencies':story,'stillStudiesRequired':['Oasis opening','irrigated farmland','library interior','coastal working quay','mountain healer','desert caravan camp','palace court'],'remainingGraphWork':['Individual character and companion dependencies','Profession and focus-path arcs','Reviewed chapter inventory/fact presets','Per-map interactions, placements and curriculum word IDs']}
Path('docs/complete-game/route-plan.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(out['counts'])
