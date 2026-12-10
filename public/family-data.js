/* Family tree data. This is the one place to edit.
   Served behind the hub login like every other file.

   showLiving: false hides birth dates, ages, years, places and registrations for anyone marked living:true.
               Set it to true to show them.

   PEOPLE: one profile per person. Leave anything unknown out.
     full     = full name (as best known)      nick = nickname     alt = name variants seen in records
     birth    = birth surname                  later = later names
     b        = date of birth when known       breg / dreg = {q, place, gro, note, ev} birth or death registration quarter
     yrs      = years from the old Ancestry tree, e.g. "1928-1986"
     d        = date of death when known       living:true = living relative
     facts    = {t, ev:[...], by, s}           notes = research notes     src = {l, u}
     hide:true hides someone from the tree without deleting them
   EVIDENCE labels (ev): "index" = civil registration index, "census" = census transcription, "parish" = parish register transcription, "family" = family recollection, "tree" = old Ancestry tree.
     An index entry shows a registration happened. It does not prove every relationship the tree suggests.
   s (status) = "likely", "possible" or "unverified". It shows as a tag, and likely or possible links are drawn dashed.
   FAMILIES: one entry per couple (or one parent) and their children.
     a, b = partners (b can be left out)   st = how sure the couple link is   reg = {q, place, gro} marriage registration
     ev   = evidence for the couple link   kids = {id, s, ev}  (s and ev describe the parent link) */
window.FAMILY = {
  root: "carl",
  showLiving: false,
  people: [
    /* Carl's household */
    {id:"carl", name:"Carl", full:"Carl Jones", rel:"Root person", living:true, b:"1983", place:"King's Lynn, Norfolk",
      facts:[
        {t:"Born 1983.", ev:["tree"]},
        {t:"Lives in King's Lynn, Norfolk.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Son of Lawrence Charles Jones and Trudi Jones. Brother of Stuart Nicholas Jones.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Married to Caley (born Griffin). Their children are Benjamyn (Ben) and Jessica.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Father of Bryony. Her mother is his ex partner Jennifer. They were not married.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Family dog: Maggie.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Started in kitchens in 1998 as a kitchen porter and waiter.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Worked up through Abacus Hotels: chef de partie, sous chef from about 2008, then Head Chef from 2014 to August 2025.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Now at Duke's Head Hotel.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Member of Lenne Lodge No. 4251 in King's Lynn. Has served as Inner Guard and Assistant Secretary.", ev:["family"], by:"Carl (self-reported)"},
        {t:"Has a Master Mason apron he believes belonged to Alan Nott's father, likely Albert E. Nott. Owner not confirmed. See Albert E. Nott and George W. Clark.", ev:["family"], by:"Carl (self-reported)", s:"unverified"}
      ]},
    {id:"caley", name:"Caley", full:"Caley Jones", birth:"Griffin", b:"17 August 1985", living:true, facts:[{t:"Born 1985.", ev:["tree"]}]},
    {id:"ben", name:"Ben", full:"Benjamyn Thomas Jones", nick:"Ben", alt:"Ben Jones (old tree)", b:"31 March 2008", living:true,
      facts:[{t:"Girlfriend Nomeda lives with the family.", ev:["family"], by:"Carl"}]},
    {id:"jessica", name:"Jessica", full:"Jessica Faith Jones", alt:"Jessica F. Jones (old tree)", b:"17 November 2009", living:true},
    {id:"jen", name:"Jennifer", full:"Jennifer Stratton", nick:"Jen", birth:"Weirich", later:"Stratton", living:true,
      facts:[{t:"Bryony's mother and Carl's ex partner. They were not married. Born Jennifer Weirich, now Jennifer Stratton.", ev:["family"], by:"Carl"}],
      notes:["Not the same person as Jennifer Clark, Stuart's wife."]},
    {id:"bryony", name:"Bryony", full:"Bryony Dawn Stratton", birth:"Weirich", later:"Stratton", b:"30 April 2002", living:true,
      facts:[{t:"Born Bryony Dawn Weirich, now Bryony Dawn Stratton. Her mother is Carl's ex partner Jennifer, and they were not married.", ev:["family"], by:"Carl"}]},

    /* Carl's parents and brother */
    {id:"lawrence", name:"Lawrence", full:"Lawrence Charles Jones", b:"1 July 1952", place:"Torquay, Devon", living:true,
      facts:[{t:"Born and lived in Torquay, Devon.", ev:["family"], by:"Family"}]},
    {id:"trudi", name:"Trudi", full:"Trudi Jones", b:"11 June 1957", place:"Ilford, East London", living:true,
      facts:[
        {t:"From Ilford, East London. The family later moved to Devon.", ev:["family"], by:"Family"},
        {t:"Confirmed the Hankins family names (Stella's parents and brother).", ev:["family"], by:"Trudi"},
        {t:"She and her nan remembered Ladies' Nights in Devon.", ev:["family"], by:"Carl"}
      ]},
    {id:"stuart", name:"Stuart", full:"Stuart Nicholas Jones", b:"1985", living:true,
      facts:[{t:"Born 1985. Lives in Australia with his family.", ev:["tree","family"]}]},
    {id:"jennifer", name:"Jennifer", full:"Jennifer Clark", birth:"Clark", living:true, rel:"Stuart's wife",
      notes:["No connection has been established between Jennifer Clark's family and Coral Stella Clark's family. Keep them as separate Clark families."]},
    {id:"austin", name:"Austin", full:"Austin", living:true, facts:[{t:"Born in Australia.", ev:["family"], by:"Carl"}]},
    {id:"parker", name:"Parker", full:"Parker", living:true, facts:[{t:"Born in Australia.", ev:["family"], by:"Carl"}]},

    /* Paternal Jones line */
    {id:"john", name:"John", full:"John J. Jones", nick:"Jack", alt:"Jack J J Jones (old tree)", yrs:"1919-1968",
      facts:[
        {t:"Marriage index entry names him John J. Jones. The old tree calls him Jack J J Jones. Carl remembers him as John. Full middle names unknown.", ev:["index","tree","family"]},
        {t:"Old tree dates: 1919 to 1968.", ev:["tree"]},
        {t:"Old tree names his mother as Harriett Jones, born around 1876. Provisional. His father is unknown.", ev:["tree"], s:"possible"}
      ],
      notes:["Get the 1946 marriage certificate (GRO 7a / 1159) for his full name and both fathers' names."]},
    {id:"lilian", name:"Lilian", full:"Lilian F. Tremlett", birth:"Tremlett", alt:"Lillian F. Tremlett (old tree)", yrs:"1926-1998",
      breg:{q:"Apr to Jun 1926", place:"Newton Abbot", gro:"5b / 190", note:"Mother's maiden name Brown", ev:["index"]},
      facts:[
        {t:"The birth and marriage indexes spell her first name Lilian. The old tree has Lillian.", ev:["index","tree"]},
        {t:"Old tree dates: 1926 to 1998.", ev:["tree"]},
        {t:"Married John J. Jones, Newton Abbot, Oct to Dec 1946, GRO 7a / 1159.", ev:["index"]}
      ]},
    {id:"harriett", name:"Harriett", full:"Harriett Jones", yrs:"b. about 1876",
      facts:[{t:"Named in the old tree as John's mother. Provisional link. Her husband is unknown.", ev:["tree"], s:"possible"},
        {t:"Old export tentatively links her to William Jones (born about 1842, Deighton) and Mary Ann Jones (born about 1857, Sheffield). Unverified.", ev:["tree"], s:"possible"}]},
    {id:"michael", name:"Michael", full:"Michael", living:true},
    {id:"pat", name:"Pat", full:"Pat", living:true},
    {id:"peter", name:"Peter", full:"Peter", living:true},
    {id:"linda", name:"Linda", full:"Linda", living:true},
    {id:"janet", name:"Janet", full:"Janet", living:true},
    {id:"david_j", name:"David", full:"David", rel:"Carl's cousin (Jones family)", living:true},
    {id:"susan", name:"Susan", full:"Susan", living:true, facts:[{t:"Has three sons. Names unknown.", ev:["family"], by:"Family"}]},
    {id:"lisa", name:"Lisa", full:"Lisa", living:true, facts:[{t:"Has one daughter and one son. Names unknown.", ev:["family"], by:"Family"}]},
    {id:"andrew", name:"Andrew", full:"Andrew", rel:"Lawrence's cousin", living:true,
      notes:["The exact connection to Lawrence is unknown, so he is not yet placed on the tree."]},
    {id:"kerryanne", name:"Kerry-Anne", full:"Kerry-Anne", living:true, notes:["May be Andrew's daughter. Provisional."]},

    /* Maternal grandparents and their children */
    {id:"alan", name:"Alan", full:"Alan John Nott", alt:"Alan J. Nott (indexes)", yrs:"1928-1986",
      breg:{q:"Jul to Sep 1928", place:"Romford", gro:"4a / 788", note:"Mother's maiden name Scotten", ev:["index"]},
      dreg:{q:"Jan to Mar 1986", place:"Huntingdon", gro:"Reg district 9, entry 939", note:"Alan John Nott, born 31 May 1928. From 1984 FreeBMD shows full date of birth.", ev:["index"]},
      facts:[
        {t:"Old tree dates: 1928 to 1986.", ev:["tree"]},
        {t:"FreeBMD death check (10 Dec 2026): Alan John Nott, born 31 May 1928, died Huntingdon, Jan to Mar 1986. The name and 1928 birth year match the old tree dates. The Romford birth index says Jul to Sep 1928, so a 31 May birth registered late is plausible but unchecked. Treat as a candidate until a certificate confirms.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"Married Coral S. Clark in Ilford in 1955.", ev:["index"]},
        {t:"Named with Coral as the new management of the Thatched Tavern, Maidencombe, Devon (opening 29 March 1972). Also named at the pub in April 1973 and April 1974.", by:"Herald Express adverts"},
        {t:"Worshipful Master of a London lodge. Lodge name and number unknown. A Devon lodge membership is not verified.", ev:["family"], by:"Jeremy Nott", s:"unverified"}
      ],
      src:[{l:"Herald Express archive", u:"https://www.britishnewspaperarchive.com/search-newspapers/results?names=Alan+Nott&newspaper=torbay+express+and+south+devon+echo&sid=119"},
           {l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"coral", name:"Coral", full:"Coral Stella Clark", alt:"Coral S. Clark (marriage index)", birth:"Clark", yrs:"1935-2015",
      facts:[
        {t:"Old tree dates: 1935 to 2015.", ev:["tree"]},
        {t:"Married Alan J. Nott in Ilford in 1955.", ev:["index"]},
        {t:"Named with Alan as the new management of the Thatched Tavern, Maidencombe, Devon (opening 29 March 1972).", by:"Herald Express adverts"},
        {t:"Parents are likely George W. Clark and Stella Gertrude Hankins.", ev:["index","family"], s:"likely"},
        {t:"FreeBMD birth check (10 Dec 2026): Coral Clark, Fulham, Jan to Mar 1935, GRO 1a / 319, mother's maiden name Hankins. The only Coral Clark born in 1935. This supports Stella Hankins as her mother. The father is not shown in the birth index.", ev:["index"], s:"likely", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"FreeBMD marriage index: Alan J Nott and Clark, Ilford, Jan to Mar 1955, GRO 5a / 880.", ev:["index"], by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"FreeBMD death check (10 Dec 2026): not found. 2015 is beyond FreeBMD's coverage.", ev:["index"], by:"FreeBMD, searched by Claude (10 Dec 2026)"}
      ],
      src:[{l:"Herald Express archive", u:"https://www.britishnewspaperarchive.com/search-newspapers/results?names=Alan+Nott&newspaper=torbay+express+and+south+devon+echo&sid=119"}]},
    {id:"jeremy", name:"Jeremy", full:"Jeremy S. Nott", rel:"Maternal uncle", b:"1960", living:true,
      facts:[
        {t:"Born 1960.", ev:["tree"]},
        {t:"Says he is a Worshipful Brother, has served as Worshipful Master and is in the Province of Hertfordshire.", ev:["family"], by:"Jeremy"},
        {t:"Says his dad, Alan Nott, was also a Worshipful Master in a London lodge.", ev:["family"], by:"Jeremy"}
      ],
      notes:["Ask Jeremy for Alan's and George's lodge names or numbers, and whether he recognises the apron."]},
    {id:"michaela", name:"Michaela", full:"Michaela", alt:"Migaela (Carl's memory, spelling uncertain)", living:true,
      notes:["Research note: Carl remembers a Sicilian connection and a name sounding like Vito on Michaela's side. Spelling and relationship unknown."]},
    {id:"daniel", name:"Daniel", full:"Daniel", living:true},
    {id:"amy", name:"Amy", full:"Amy", living:true},
    {id:"danuta", name:"Danuta", full:"Danuta", living:true},
    {id:"alicja", name:"Alicja", full:"Alicja", living:true},

    /* The Nott and Scotten line */
    {id:"david_n", name:"David", full:"David C. Nott", rel:"Alan's brother (Nott family)", living:true,
      breg:{q:"Apr to Jun 1929", place:"Romford", gro:"4a / 892", note:"Mother's maiden name Scotten", ev:["index"]},
      facts:[
        {t:"Strong record match for Alan's brother David. Mother's maiden name Scotten.", ev:["index"], s:"likely"},
        {t:"He and his wife Colleen live in Canada.", ev:["family"], by:"Carl"}
      ],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"colleen", name:"Colleen", full:"Colleen", rel:"David's daughter, Trudi's cousin", living:true, facts:[{t:"David's daughter and Trudi's first cousin, so Carl's first cousin once removed. Carl corrected this on 10 Dec 2026; the earlier note had her as David's partner.", ev:["family"], by:"Carl"},{t:"Lives in Canada with David.", ev:["family"], by:"Carl"}]},
    {id:"albert", name:"Albert", full:"Albert E. Nott", yrs:"b. 1898",
      facts:[
        {t:"Old tree birth year: 1898.", ev:["tree"]},
        {t:"Likely father of Alan and David. Married Elsie W. Scotten, Jan to Mar 1926, Romford, GRO 4a / 693.", ev:["index"], s:"likely"},
        {t:"Full middle name unverified.", ev:["tree"], s:"unverified"},
        {t:"FreeBMD death check (10 Dec 2026): Albert E Nott, age 60, Braintree, Oct to Dec 1958, GRO 4a / 342. Age 60 gives a birth about 1898, and Braintree is where his wife's mother died in 1955. Name, initial and age match only, so treat it as a candidate. Other Albert E Nott deaths (Bristol 1942 age 76, Bristol 1967 age 80) are too old.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"Carl believes his Master Mason apron belonged to Albert. Not confirmed. Albert's Masonic membership and lodge are unverified.", ev:["family"], by:"Carl", s:"unverified"}
      ],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"elsie", name:"Elsie", full:"Elsie W. Scotten", birth:"Scotten", yrs:"1900-1998",
      facts:[
        {t:"Carl remembers that Alan's mother was called Elsie.", ev:["family"], by:"Carl"},
        {t:"Old tree dates: 1900 to 1998.", ev:["tree"]},
        {t:"Leading birth candidate: Elsie Winifred Scotten, Romford, Jul to Sep 1900, GRO 4a / 551.", ev:["index"], s:"likely"},
        {t:"Alternative candidate: Elsie Winifred Scotten, West Ham, Apr to Jun 1909, GRO 4a / 392.", ev:["index"], s:"possible"},
        {t:"Old tree gives her parents as Henry James Scotten and Prothesa Edith Day.", ev:["tree"], s:"possible"},
        {t:"FreeBMD marriage check (10 Dec 2026): Elsie W Scotten and Albert E Nott are on the same Romford marriage index page, Jan to Mar 1926, GRO 4a / 693. After that she would be indexed as Elsie W Nott.", ev:["index"], s:"likely", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"FreeBMD death check (10 Dec 2026): no death can be found for her. The old tree gives 1998, which is after the years FreeBMD covers well, and a search under Elsie W Nott returned nothing. Her death needs the GRO death index or a certificate. No entry is claimed.", ev:["index"], by:"FreeBMD, searched by Claude (10 Dec 2026)"}
      ],
      notes:["Key link to the older maternal line. Check the 1900 Romford birth record, GRO 4a / 551, for Henry James Scotten and Prothesa Edith Day. Keep both birth candidates until then."],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"henry", name:"Henry", full:"Henry James Scotten", birth:"Scotten", yrs:"b. 1870", dreg:{q:"Apr to Jun 1965", place:"Chelmsford", gro:"4a / 509", note:"Possible entry: Henry J Scotten, age 95. Name, middle initial and age all fit a 1870 birth. Not confirmed.", ev:["index"]}, breg:{q:"Apr to Jun 1870", place:"Stepney", gro:"1C / 494, Occasional Copy A", note:"Official GRO Online Birth Index. Order the certificate with this reference. FreeBMD gives page 495 for the same registration, so the two sources differ by one page. Both are kept.", ev:["index"]},
      facts:[{t:"Official GRO Online Birth Index: Henry James Scotten, Stepney, Apr to Jun 1870, volume 1C, page 494, Occasional Copy A. Mother's maiden surname indexed as DODSHOM.", ev:["index"], by:"GRO Online Birth Index (screenshot of the search result, from Carl)"},
        {t:"FreeBMD gives the same registration as GRO 1c / 495. Page discrepancy noted. Use 1C / 494, Occasional Copy A when ordering from the GRO.", ev:["index"], by:"FreeBMD"},
        {t:"FreeBMD check (9 Dec 2026): the only Henry James Scotten birth indexed from Mar to Dec 1870 is Stepney, Jun 1870, 1c 495. Other Scotten births that year: Charlotte Jane (Poplar), Henry Edward (Shoreditch) and William Charles (Mile End).", ev:["index"], by:"FreeBMD, searched by Claude in Carl's browser"},
        {t:"Strong evidence that his mother was Catherine Dodshon: the birth index gives her maiden surname as Dodshom, a spelling variant. Charles Scotten is still only his likely father. The full birth entry or another record naming him is needed to verify that.", ev:["index","tree"], s:"likely"},
        {t:"Old tree birth year: 1870.", ev:["tree"]},
        {t:"Old Ancestry export gives birth 25 June 1870 at Limehouse and names Charles Scotten and Catherine Dodshon as parents. The father link stays provisional until the full Stepney birth entry is checked.", ev:["tree"], s:"possible"}, {t:"Married Prothesa Edith Day, Stepney, Jul to Sep 1899, GRO 1c / 660.", ev:["index"], s:"likely"},
        {t:"FreeBMD death check (10 Dec 2026): Henry J Scotten, age 95, Chelmsford, Apr to Jun 1965, GRO 4a / 509. Age 95 in 1965 gives a birth about 1870, and Chelmsford is in Essex near Braintree, where his wife died in 1955. Name, initial and age match only, so treat it as a candidate. The only other Henry Scotten death indexed from 1900 to 1960 is Henry E, age 77, Southend, 1947, which does not fit.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude (10 Dec 2026)"}]},
    {id:"edith", name:"Prothesa Edith", full:"Prothesa Edith Day", birth:"Day", later:"Scotten", yrs:"1876-1955 (old tree)",
      breg:{q:"Oct to Dec 1875", place:"Poplar", gro:"1c / 709", ev:["index"]},
      dreg:{q:"Oct to Dec 1955", place:"Braintree", gro:"4a / 336", note:"Matching death entry for Prothesa E. Scotten, age 80, which fits a 1875 birth", ev:["index"]},
      facts:[
        {t:"Old tree dates: 1876 to 1955.", ev:["tree"]},
        {t:"1881 census, Poplar (transcription preview, Findmypast): daughter Prothesia A Day, aged 5 (born about 1875 to 1876), in the household of Alfred R Day. The middle initial reads A, not E, so the transcription may be wrong. Siblings listed: George H, Alfred M, Emily S, Percy R, Harriett H.", ev:["census"], by:"1881 census transcription", s:"likely"},
        {t:"The birth index gives Oct to Dec 1875, not the tree's 1876. Difference flagged, not resolved.", ev:["index","tree"], s:"unverified"}
      ],
      notes:["Separate profile from her mother, Prothesa Honora Ayres. The old tree shows them as mother and daughter."]},
    {id:"alfred", name:"Alfred", full:"Alfred Richard Day", birth:"Day", yrs:"1845-1920",
      facts:[{t:"Old tree dates: 1845 to 1920.", ev:["tree"]},
        {t:"1881 census, Poplar (transcription preview, Findmypast): Alfred R Day, born 1846 in Limehouse. Household: wife Prothesia H (34), children George H (10), Alfred M (8), Emily S (6), Prothesia A (5), Percy R (1), Harriett H (0), and a lodger. Fits this family. The old tree has 1845, the census 1846.", ev:["census"], by:"1881 census transcription", s:"likely"}, {t:"Married Prothesa Honora Ayres, Poplar, Jan to Mar 1870, GRO 1c / 878.", ev:["index"], s:"likely"}]},
    {id:"honora", name:"Prothesa Honora", full:"Prothesa Honora Ayres", alt:"Prothesa Honor Ayres (1846 birth index); Prothesia H Day (1881 census)", birth:"Ayres", later:"Day", yrs:"1846-1924",
      breg:{q:"Oct to Dec 1846", place:"St Luke's, London", gro:"2 / 295", note:"Registered as Prothesa Honor Ayres", ev:["index"]},
      dreg:{q:"Oct to Dec 1924", place:"Romford", gro:"4a / 433", note:"Matching death entry for Prothesa H. Day, age 78", ev:["index"]},
      facts:[{t:"Old tree dates: 1846 to 1924.", ev:["tree"]},
        {t:"1881 census, Poplar (transcription preview, Findmypast): wife Prothesia H Day, aged 34 (born about 1846 to 1847), with Alfred R Day. Fits the tree.", ev:["census"], by:"1881 census transcription", s:"likely"}, {t:"Married Alfred Richard Day, Poplar, Jan to Mar 1870, GRO 1c / 878. The 1870 index spells her Prothesa Honora Ayres.", ev:["index"]},
        {t:"Old tree gives her parents as James Ayres and Honor T. Dodd. Provisional until the 1846 birth record verifies it.", ev:["tree"], s:"possible"},
        {t:"May have been named after the earlier child, Prothesa Ayres, who died young.", ev:["index"], s:"possible"}
      ],
      notes:["Separate profile from her daughter, Prothesa Edith Day, and from the elder Prothesa Ayres. Check the 1846 St Luke's birth record, GRO 2 / 295, then verify the Ayres, Dodd and Toms links through parish registers."]},
    {id:"james", name:"James", full:"James Ayres", birth:"Ayres", yrs:"1818-1846",
      dreg:{q:"Jul to Sep 1846", place:"Stoke Damerel, Devon", gro:"9 / 254", note:"Possible entry. Keep provisional until his age or occupation can be checked.", ev:["index"]},
      facts:[
        {t:"Old tree dates: 1818 to 1846.", ev:["tree"], s:"possible"},
        {t:"Appears with Honor Dodd on the same marriage index page, East Stonehouse, Devon, Oct to Dec 1839, GRO volume 9, page 377.", ev:["index"], s:"likely"},
        {t:"1841 census: James Ayres, 20, cabinet maker, Chapel Street, East Stonehouse. Household includes Prothesa Ayres, aged four months. Census reference HO 107/276, enumeration district 4, folio 4, page 2. Adult ages in 1841 were rounded down, so 20 means 20 to 24.", ev:["census"], by:"1841 census transcription (FreeCEN)"},
        {t:"Possible death entry: Stoke Damerel, Devon, Jul to Sep 1846, GRO 9 / 254. Provisional.", ev:["index"], s:"possible"}
      ],
      src:[{l:"FreeCEN 1841 transcription", u:"https://www.freecen.org.uk/search_records/5a1465f3f4040b9d6e5c1fc0/honor-ayres-1841-devon-devonport-borough-1821-"},
           {l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"prothesa_o", name:"Prothesa", full:"Prothesa Ayres", birth:"Ayres", rel:"Elder child of James and Honor (not the same as Prothesa Honora)",
      breg:{q:"Jan to Mar 1841", place:"East Stonehouse", note:"Likely birth entry", ev:["index"]},
      dreg:{q:"Jan to Mar 1843", place:"East Stonehouse", gro:"9 / 266", note:"Likely matching death entry", ev:["index"]},
      facts:[
        {t:"1841 census: Prothesa Ayres, aged four months, in the household of James and Honor Ayres, Chapel Street, East Stonehouse.", ev:["census"], by:"1841 census transcription (FreeCEN)"},
        {t:"Likely birth registered East Stonehouse, Jan to Mar 1841. Likely death registered there Jan to Mar 1843, GRO 9 / 266.", ev:["index"], s:"likely"}
      ],
      notes:["Keep distinct from the younger Prothesa (Prothesa Honora Ayres, born 1846). The younger child may have been named after her."],
      src:[{l:"FreeCEN 1841 transcription", u:"https://www.freecen.org.uk/search_records/5a1465f3f4040b9d6e5c1fc0/honor-ayres-1841-devon-devonport-borough-1821-"}]},
    {id:"honor", name:"Honor", full:"Honor T. Dodd", birth:"Dodd", later:"Ayres", yrs:"1817-1892",
      alt:"Honer (transcribed so on the 1839 marriage index page)",
      facts:[
        {t:"Old tree dates: 1817 to 1892.", ev:["tree"], s:"possible"},
        {t:"Appears with James Ayres on the same marriage index page, East Stonehouse, Devon, Oct to Dec 1839, GRO 9 / 377. Also transcribed as Honer.", ev:["index"], s:"likely"},
        {t:"1841 census: Honor Ayres, 20, Chapel Street, East Stonehouse, with James Ayres and baby Prothesa.", ev:["census"], by:"1841 census transcription (FreeCEN)"},
        {t:"Old tree gives her mother as Ann Toms. Her father is unknown. Provisional.", ev:["tree"], s:"possible"}
      ],
      notes:["The full 1839 marriage entry may identify her father and help narrow the baptism search.","The old Ancestry export has a second Ann Toms profile with the same dates, linked to both Honor and James. Both profiles need review before either is trusted."],
      src:[{l:"FreeCEN 1841 transcription", u:"https://www.freecen.org.uk/search_records/5a1465f3f4040b9d6e5c1fc0/honor-ayres-1841-devon-devonport-borough-1821-"}]},
    {id:"ann", name:"Ann", full:"Ann Toms", birth:"Toms", yrs:"1781-1833",
      facts:[{t:"Old tree dates: 1781 to 1833.", ev:["tree"], s:"possible"}, {t:"Public parish searches found no baptism or burial that verified the link to Honor Dodd. Provisional.", ev:["tree"], s:"unverified"}, {t:"If the whole line holds, Ann is Carl's 5x great-grandmother and the earliest named ancestor found so far.", ev:["tree"], s:"possible"}]},

    /* Coral Clark's parents and the Hankins line */
    {id:"george", name:"George", full:"George W. Clark", alt:"George W. Clarke (old tree and Jeremy's message)", birth:"Clark", yrs:"d. 1977",
      facts:[
        {t:"Likely father of Coral Stella Clark. Jeremy called him Alan's father-in-law, and Carl also remembers him as Coral's dad.", ev:["family","index"], by:"Jeremy and Carl", s:"likely"},
        {t:"Appears with Stella G. Hankins on the same marriage index page, Oct to Dec 1934, Surrey North Eastern, GRO 2a / 126. The index spells it Clark.", ev:["index"], s:"likely"},
        {t:"Old tree gives his death year as 1977. Middle name and birth year unknown.", ev:["tree"]},
        {t:"FreeBMD death check (10 Dec 2026): George William Clark, born 12 Feb 1885, died Torbay, Jan to Mar 1977. Torbay fits the Devon link, since Stella lived at Babbacombe, and 1977 matches the old tree. Another George William Clark (with extra initials, born 1900) died in Surrey North West in Jul to Sep 1977. Name and year match only, so treat the Torbay entry as a candidate. A 1885 birth would make him 49 at the 1934 marriage.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"Says George had served as Worshipful Master. May be the grandfather Jeremy meant when he said his dad and grandfather belonged to London lodges.", ev:["family"], by:"Jeremy", s:"unverified"},
        {t:"The Stage, 4 March 1920, page 17, mentions a George Clark being passed to the second degree. Not linked to this George W. Clark. Research lead only.", by:"The Stage", s:"unverified"},
        {t:"Another possible owner of the Master Mason apron on this side of the family.", ev:["family"], by:"Carl", s:"unverified"}
      ],
      notes:["Get the 1934 marriage certificate (GRO 2a / 126) for his full name, age, occupation and father's name."],
      src:[{l:"FreeBMD marriage index", u:"https://www.freebmd.org.uk/cgi/search.pl?start=1920&type=Marriages&eq=4&end=1960&sq=1&given=Stella&surname=Hankins"}]},
    {id:"stella", name:"Stella", full:"Stella Gertrude Hankins", birth:"Hankins", later:"Stella Clark, later Stella Wilcox", yrs:"1912-2009",
      facts:[
        {t:"Old tree dates: 1912 to 2009.", ev:["tree"]},
        {t:"Became Stella Clark, then Stella Wilcox.", ev:["family"], by:"Carl and family"},
        {t:"FreeBMD birth check (10 Dec 2026): Stella G Hankins, Fulham, Jan to Mar 1912, GRO 1a / 552, mother's maiden name Wells. This matches Percy Hankins and Gertrude Wells as her parents, and the year matches the old tree. Likely, not confirmed.", ev:["index"], s:"likely", by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"FreeBMD death check (10 Dec 2026): not found. 2009 is beyond FreeBMD's coverage, and the Wilcox marriage was not searched.", ev:["index"], by:"FreeBMD, searched by Claude (10 Dec 2026)"},
        {t:"Carl remembers visiting Stella and Arthur at 66 St Anne's Road, Babbacombe.", ev:["family"], by:"Carl"},
        {t:"Carl remembers at least one other brother besides Charley, possibly a prisoner of war. Name and military history unknown.", ev:["family"], by:"Carl"}
      ],
      notes:["Identify Stella's other brother and check the Hankins brothers' military records."],
      src:[{l:"FreeBMD marriage index", u:"https://www.freebmd.org.uk/cgi/search.pl?start=1920&type=Marriages&eq=4&end=1960&sq=1&given=Stella&surname=Hankins"}]},
    {id:"arthur", name:"Arthur", full:"Arthur Wilcox", rel:"Stella's later husband",
      facts:[
        {t:"Wrote a book about a moon rocket. Carl has copies.", ev:["family"], by:"Carl"},
        {t:"Also wrote Talking About Money: An Ordinary Family Discusses Everyday Problems.", by:"Book listing"},
        {t:"Carl remembers Arthur may have been a professor.", ev:["family"], by:"Carl", s:"unverified"}
      ],
      src:[{l:"Book listing", u:"https://www.goodreads.com/book/show/235548763-talking-about-money"}]},
    {id:"percy", name:"Percy", full:"Percy Samuel C. Hankins", b:"1887 (provisional match)", place:"Paddington",
      facts:[
        {t:"Provisional birth match: Paddington, 1887.", ev:["index"], s:"possible"},
        {t:"Married Gertrude Constance Wells, Croydon, Jul to Sep 1908, GRO 2a / 558.", ev:["index"]},
        {t:"Carl's great-great-grandfather by the family's account. Earliest generation identified on this line.", ev:["family"]}
      ],
      notes:["Verify the provisional birth entry before adding his parents. The 1908 marriage certificate (GRO 2a / 558) shows both fathers' names."],
      src:[{l:"Marriage index", u:"https://www.freebmd2.org.uk/6b188fdffc20a186ef115f2f/5fGRTkpTWalrEum3SrSa1Q/same_page_entries"}]},
    {id:"gertrude", name:"Gertrude", full:"Gertrude Constance Wells", birth:"Wells", b:"1884 (provisional match)", place:"Kensington",
      facts:[
        {t:"Provisional birth match: Kensington, 1884.", ev:["index"], s:"possible"},
        {t:"Carl's great-great-grandmother by the family's account. Earliest generation identified on this line.", ev:["family"]}
      ],
      notes:["Verify the provisional birth entry before adding her parents."],
      src:[{l:"Marriage index", u:"https://www.freebmd2.org.uk/6b188fdffc20a186ef115f2f/5fGRTkpTWalrEum3SrSa1Q/same_page_entries"}]},
    {id:"charley", name:"Charley", full:"Charles Hankins", nick:"Charley",
      facts:[{t:"Lost his legs in the war.", ev:["family"], by:"Family"}],
      notes:["Carl remembers at least one other brother of Stella and Charley. See Stella. Check both brothers' military records."]},

    /* Lilian's parents */
    {id:"reginald", name:"Reginald", full:"Reginald V. Tremlett", birth:"Tremlett", yrs:"1901-1960",
      facts:[{t:"Old tree dates: 1901 to 1960.", ev:["tree"]}, {t:"Married Eleanor E. Brown, Newton Abbot, Apr to Jun 1924, GRO 5b / 344.", ev:["index"]}]},
    {id:"eleanor", name:"Eleanor", full:"Eleanor E. Brown", birth:"Brown", later:"Tremlett", yrs:"b. 1905",
      facts:[{t:"Old tree birth year: 1905.", ev:["tree"]}, {t:"Lilian's birth index gives mother's maiden name Brown, which fits.", ev:["index"], s:"likely"}]},

    /* Caley's Griffin and Adams family */
    {id:"robin", name:"Robin", full:"Robin Griffin", living:true, facts:[{t:"The family is associated with King's Lynn.", ev:["family"], by:"Carl"}]},
    {id:"eileen", name:"Eileen", full:"Eileen Griffin", birth:"Adams", later:"Griffin", living:true,
      facts:[{t:"Married name Griffin, maiden surname Adams.", ev:["family"], by:"Carl"}]},
    {id:"aaron", name:"Aaron", full:"Aaron", living:true},
    {id:"wayne", name:"Wayne", full:"Wayne", living:true},
    {id:"kerry", name:"Kerry", full:"Kerry", rel:"Caley's sister", living:true},

    {id:"charles_s", name:"Charles", full:"Charles Scotten",birth:"Scotten",
      facts:[{t:"Likely father of Henry James Scotten. The old export names him, and Henry's 1870 birth index gives the mother's maiden name as Dodshom, which fits Catherine Dodshon. No record seen yet names Charles as the father. The full birth entry or another record naming him is needed to verify it.", ev:["index","tree"], s:"likely"},
        {t:"Shares the Bermondsey marriage index page with Catherine Dodshon, Oct to Dec 1852, GRO 1d / 91.", ev:["index"], s:"likely"},
        {t:"FreeBMD check (9 Dec 2026): the only Charles Scotten marriage indexed anywhere in England and Wales from 1850 to 1855 is Bermondsey, Dec 1852, 1d 91. The only Dodshon-spelled woman indexed marrying in 1852 is Catherine Dodshon on the same page. A marriage index page holds both spouses, so this points strongly to them being a couple. The certificate would confirm it. FreeBMD may not cover every entry.", ev:["index"], s:"likely", by:"FreeBMD, searched by Claude in Carl's browser"},
        {t:"FreeBMD death check (9 Dec 2026), Charles Scotten 1853 to 1912: one entry fits his age, Charles Scotten aged 62, Poplar, Jul to Sep 1878, 1c / 400. That gives a birth about 1816 and sits near Limehouse and Stepney where Henry was born. It is a name and age match only, so treat it as a candidate. Other Charles Scotten deaths listed are too young or too old to be him.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude in Carl's browser"},
        {t:"Export links his parents as Christopher Scotten and Mary Kinniment.", ev:["tree"], s:"possible"}]},
    {id:"catherine", name:"Catherine", full:"Catherine Dodshon",birth:"Dodshon", alt:"Catharine Dodshon (baptism spelling); Dodshom (1870 birth index spelling)", b:"23 December 1832",
      facts:[{t:"Baptised 28 June 1837 at St Mary Magdalene, Woolwich, as Catharine, daughter of James Dodshon, cordwainer, and Chasity. Address: Church Street.", ev:["parish"], by:"FreeREG transcription"},
        {t:"Strong evidence she is Henry James Scotten's mother: his 1870 Stepney birth index entry gives the mother's maiden surname as Dodshom. Dodshom is the birth index spelling and Dodshon is the spelling in her 1852 marriage index entry. The full birth entry would confirm it.", ev:["index"], s:"likely"},
        {t:"Old export also gives her as Charles Scotten's wife. They share the Bermondsey marriage index page, Oct to Dec 1852, GRO 1d / 91. FreeBMD check (9 Dec 2026): she is the only Dodshon-spelled woman indexed marrying in 1852.", ev:["tree","index"]},
        {t:"FreeBMD death check (9 Dec 2026), Catherine Scotten 1853 to 1912: Catherine Scotten aged 78, Willesden, Oct to Dec 1910, 3a / 126. Born 23 December 1832 she would be 77 or 78 that quarter, so the age fits. It is a name and age match only, so treat it as a candidate. The other entries are a baby (1887) and a woman of 34 (1889), so they are not her.", ev:["index"], s:"possible", by:"FreeBMD, searched by Claude in Carl's browser"}],
      src:[{l:"Catharine Dodshon baptism 1837", u:"https://www.freereg.org.uk/search_records/683c59458655740fb9fac17c/catharine-dodshon-baptism-kent-woolwich-1837-06-28"}]},
    {id:"james_d", name:"James", full:"James Dodshon",birth:"Dodshon", b:"29 August 1808", d:"3 January 1836", place:"Woolwich, Kent",
      facts:[{t:"Strong match for Catherine's father. Baptised 7 September 1808 at St Mary Magdalene, Woolwich, son of Robert and Sarah Dodshon.", ev:["parish"], s:"likely"},
        {t:"Likely burial 3 January 1836, aged 28, of Carey Square, Woolwich.", ev:["parish"], s:"likely"},
        {t:"Described as a cordwainer in his daughter's baptism.", ev:["parish"]}],
      src:[{l:"James Dodshon baptism 1808", u:"https://www.freereg.org.uk/search_records/683c4b358655740fb9f51544/james-dodshon-baptism-kent-woolwich-1808-09-07"},{l:"James Dodshon burial 1836", u:"https://www.freereg.org.uk/search_records/683c63908655740fb9fdcdd4/james-dodshon-burial-kent-woolwich-1836-01-03"}]},
    {id:"chasity", name:"Chasity", full:"Chasity",rel:"Wife of James Dodshon. Maiden name unknown.",
      facts:[{t:"Named as mother in Catherine's 1837 baptism. Maiden name unknown.", ev:["parish"]}]},
    {id:"robert_y", name:"Robert", full:"Robert Dodshon",birth:"Dodshon", alt:"Robert Dotshon (1768 baptism spelling); Robert Dodshon (burial)", b:"14 May 1768", d:"13 September 1843", rel:"Younger Robert",
      facts:[{t:"Strong match: born 14 May 1768, baptised 5 June 1768 in Woolwich as Robert Dotshon, son of Robert and Ann.", ev:["parish"], s:"likely"},
        {t:"Matching burial 13 September 1843, aged 75, of Greenwich Union Workhouse, at St Mary Magdalene, Woolwich.", ev:["parish"], s:"likely"},
        {t:"Old export names his wife as Sarah Crawford and cites a marriage on 11 February 1793 at St Leonard, Shoreditch (archive ref P91/LEN/A/01/Ms 7498/17). That citation has not been independently checked.", ev:["tree"], s:"unverified"}],
      notes:["Keep separate from his father, the elder Robert."],
      src:[{l:"Robert Dotshon baptism 1768", u:"https://www.freereg.org.uk/search_records/683c5b378655740fb9fb9562/robert-dotshon-baptism-kent-woolwich-1768-06-05"},{l:"Robert Dodshon burial 1843", u:"https://www.freereg.org.uk/search_records/683c64bd8655740fb9fdfb34/robert-dodshon-burial-kent-woolwich-1843-09-13"}]},
    {id:"sarah_c", name:"Sarah", full:"Sarah Crawford",alt:"Sarah Dodshon",
      facts:[{t:"Named by the old export as the younger Robert's wife. Marriage citation (St Leonard, Shoreditch, 11 February 1793) unchecked.", ev:["tree"], s:"unverified"},
        {t:"Named as James Dodshon's mother in his 1808 baptism (as Sarah, wife of Robert).", ev:["parish"]}]},
    {id:"robert_e", name:"Robert", full:"Robert Dodshon",birth:"Dodshon", rel:"Elder Robert, probable 6x great-grandfather of Carl if the Scotten link holds",
      facts:[{t:"Named as father in the 1765 baptism of George and the 1768 baptism of Robert, both in Woolwich, with wife Ann.", ev:["parish"], s:"likely"}],
      notes:["Find the elder Robert and Ann's marriage or earlier Woolwich records. A Robert Dodson baptised in Deptford in January 1726/27 is a research candidate only. Do not link him without evidence."]},
    {id:"ann_d", name:"Ann", full:"Ann Dodshon",rel:"Wife of the elder Robert. Maiden name open.",
      facts:[{t:"Named as mother in the 1765 and 1768 Woolwich baptisms.", ev:["parish"], s:"likely"}]},
    {id:"george_d", name:"George", full:"George Dodshon",birth:"Dodshon", alt:"George Dots_h_on (transcription)", b:"5 July 1765", rel:"Likely brother of the younger Robert",
      facts:[{t:"Baptised 14 July 1765 in Woolwich, son of Robert and Ann.", ev:["parish"], s:"likely"}],
      src:[{l:"George Dodshon baptism 1765", u:"https://www.freereg.org.uk/search_records/683c5ab58655740fb9fb5ede/george-dots-_h-on-baptism-kent-woolwich-1765-07-14"}]},
    {id:"christopher", name:"Christopher", full:"Christopher Scotten",
      facts:[{t:"Old export links him to Mary Kinniment, with a Portsea marriage on 17 April 1815, and as Charles Scotten's father. Needs verification.", ev:["tree"], s:"unverified"}]},
    {id:"mary_k", name:"Mary", full:"Mary Kinniment",
      facts:[{t:"Old export links her to Christopher Scotten, Portsea marriage 17 April 1815. Needs verification.", ev:["tree"], s:"unverified"}]},
    {id:"edward", name:"Edward", full:"Edward Christmas Day",birth:"Day",
      facts:[{t:"Old export names him as Alfred Richard Day's father. An 1833 Whitechapel marriage lead to Susannah Clisby needs checking.", ev:["tree"], s:"possible"}]},
    {id:"susannah", name:"Susannah", full:"Susannah Clisby",birth:"Clisby", alt:"Clizby",
      facts:[{t:"Old export names her as Alfred Richard Day's mother and as daughter of Hugh Clisby and Elizabeth Clark. Parent link still needs checking.", ev:["tree"], s:"possible"}]},
    {id:"hugh", name:"Hugh", full:"Hugh Clisby",birth:"Clisby", alt:"Hugh Clizby (marriage spelling)",
      facts:[{t:"Married Elizabeth Clark, 5 June 1797, St Giles, Chalfont St Giles, Buckinghamshire. The marriage supports the couple's identity. It does not prove Susannah is their daughter.", ev:["parish"]},
        {t:"Old export links him to Joseph Clisby (1752) and Ann Bradwyn.", ev:["tree"], s:"possible"}],
      src:[{l:"Hugh Clizby and Elizabeth Clark marriage 1797", u:"https://www.freereg.org.uk/search_records/6828fddf86557420f9a0d09e/hugh-clizby-eliz-clark-marriage-buckinghamshire-chalfont-st-giles-1797-06-05"}]},
    {id:"elizabeth_c", name:"Elizabeth", full:"Elizabeth Clark",birth:"Clark", b:"6 March 1774", rel:"Birth date is a baptism date from the old export",
      facts:[{t:"Old export gives a baptism on 6 March 1774 and names Wootton Clark and Susannah as parents.", ev:["tree"], s:"possible"},
        {t:"Married Hugh Clizby, 5 June 1797, Chalfont St Giles.", ev:["parish"]}],
      notes:["Kept separate from the Clark family of Coral and George."]},
    {id:"wootton", name:"Wootton", full:"Wootton Clark",birth:"Clark",
      facts:[{t:"Named by the old export as Elizabeth Clark's father. Provisional.", ev:["tree"], s:"possible"}]},
    {id:"susannah_c", name:"Susannah", full:"Susannah",rel:"Wife of Wootton Clark",
      facts:[{t:"Named by the old export as Elizabeth Clark's mother. Provisional.", ev:["tree"], s:"possible"}]},
    {id:"joseph_c", name:"Joseph", full:"Joseph Clisby",birth:"Clisby", yrs:"b. 1752 (old export)",
      facts:[{t:"Old export links him to Ann Bradwyn and to Hew Clizby. Provisional.", ev:["tree"], s:"possible"}]},
    {id:"ann_b", name:"Ann", full:"Ann Bradwyn",birth:"Bradwyn",
      facts:[{t:"Named by the old export as Joseph Clisby's wife. Provisional.", ev:["tree"], s:"possible"}]},
    {id:"hew", name:"Hew", full:"Hew Clizby",yrs:"b. 1707 (old export)",
      facts:[{t:"Earliest dated candidate in the export. Provisional. Do not extend the direct tree to him without records.", ev:["tree"], s:"unverified"}]},
    {id:"william_j", name:"William", full:"William Jones",yrs:"b. about 1842 (old export)", place:"Deighton",
      facts:[{t:"Old export tentatively names him as Harriett Jones's father. Unverified.", ev:["tree"], s:"possible"}]},
    {id:"maryann_j", name:"Mary Ann", full:"Mary Ann Jones",yrs:"b. about 1857 (old export)", place:"Sheffield",
      facts:[{t:"Old export tentatively names her as Harriett Jones's mother. Unverified.", ev:["tree"], s:"possible"}]},
    {id:"mary_j", name:"Mary", full:"Mary Jones",yrs:"b. about 1799 (old export)", place:"Llangenllo, Cardiganshire",
      facts:[{t:"Old export attaches her to Mary Ann Jones. The age gap is about 58 years, so this link is very unlikely.", ev:["tree"], s:"unverified"}]},
    {id:"donald", name:"Donald", full:"Donald Percy Hankins",birth:"Hankins", b:"13 October 1909 (export)", rel:"Carl says Donald and Sam are two different people",
      facts:[{t:"Birth registered Croydon, Oct to Dec 1909, GRO 2a / 248.", ev:["index"], s:"likely"},
        {t:"Old export gives birth 13 October 1909 in Croydon. It gives the same birth date to Sam Hankins, who may be a twin. Carl confirms they are separate people.", ev:["tree","family"]},
        {t:"POW roll: Private Donald Hankins, Royal Norfolk Regiment, service no. 5778094, captured 1 February 1942, Japanese POW card WO 345/23.", ev:["tree"], by:"FEPOW roll"}],
      src:[{l:"FEPOW roll entry", u:"https://www.fepow.family/Research/British_FEPOWs/H/html/ha-hc_database_675.htm"}]},
    {id:"sam", name:"Sam", full:"Sam Hankins", birth:"Hankins", b:"13 October 1909 (export)", rel:"Separate from Donald (confirmed by Carl). Possibly a twin.",
      facts:[{t:"Old export lists him as male, born 13 October 1909 in Croydon, the same date as Donald. Carl says they are separate people. Full name unknown.", ev:["tree","family"]},
        {t:"The export attaches the same POW source to Sam and Donald. Which of them it fits is not confirmed. The roll names Donald.", ev:["tree"], s:"unverified"}]}
  ],
  families: [
    {id:"f1", a:"lawrence", b:"trudi", kids:[{id:"carl", ev:["family","tree"]},{id:"stuart", ev:["family","tree"]}]},
    {id:"f2", a:"stuart", b:"jennifer", kids:[{id:"austin"},{id:"parker"}]},
    {id:"f3", a:"carl", b:"caley", kids:[{id:"ben", ev:["family","tree"]},{id:"jessica", ev:["family","tree"]}]},
    {id:"f4", a:"carl", b:"jen", rel:"Ex partner, not married", kids:[{id:"bryony", ev:["family"]}]},
    {id:"f5", a:"robin", b:"eileen", kids:[{id:"caley"},{id:"aaron"},{id:"wayne"},{id:"kerry"}]},
    {id:"f6", a:"alan", b:"coral", reg:{q:"1955", place:"Ilford"}, ev:["index"], kids:[{id:"trudi", ev:["family"]},{id:"jeremy", ev:["family","tree"]}]},
    {id:"f7", a:"jeremy", b:"michaela", kids:[{id:"daniel"},{id:"amy"}]},
    {id:"f8", a:"jeremy", b:"danuta", kids:[{id:"alicja"}]},
    {id:"f9", a:"albert", b:"elsie", st:"likely", reg:{q:"Jan to Mar 1926", place:"Romford", gro:"4a / 693"}, ev:["index","family"],
      kids:[{id:"alan", s:"likely", ev:["index","family"]},{id:"david_n", s:"likely", ev:["index"]}]},
    {id:"f10", a:"david_n", kids:[{id:"colleen", ev:["family"]}]},
    {id:"f11", a:"george", b:"stella", st:"likely", reg:{q:"Oct to Dec 1934", place:"Surrey North Eastern", gro:"2a / 126"}, ev:["index","family"],
      kids:[{id:"coral", s:"likely", ev:["family","index"]}]},
    {id:"f12", a:"stella", b:"arthur", kids:[]},
    {id:"f13", a:"percy", b:"gertrude", reg:{q:"Jul to Sep 1908", place:"Croydon", gro:"2a / 558"}, ev:["index","family"],
      kids:[{id:"stella", ev:["family"]},{id:"charley", ev:["family"]},{id:"donald", s:"likely", ev:["index","family"]},{id:"sam", s:"likely", ev:["tree","family"]}]},
    {id:"f14", a:"john", b:"lilian", reg:{q:"Oct to Dec 1946", place:"Newton Abbot", gro:"7a / 1159"}, ev:["index"],
      kids:[{id:"lawrence", ev:["family"]},{id:"michael"},{id:"peter"},{id:"linda"},{id:"janet"}]},
    {id:"f15", a:"michael", b:"pat", kids:[{id:"david_j"},{id:"susan"},{id:"lisa"}]},
    {id:"f16", a:"andrew", kids:[{id:"kerryanne", s:"possible"}]},
    {id:"f17", a:"harriett", kids:[{id:"john", s:"possible", ev:["tree"]}]},
    {id:"f18", a:"reginald", b:"eleanor", reg:{q:"Apr to Jun 1924", place:"Newton Abbot", gro:"5b / 344"}, ev:["index","tree"],
      kids:[{id:"lilian", s:"likely", ev:["tree","index"]}]},
    {id:"f19", a:"henry", b:"edith", st:"likely", reg:{q:"Jul to Sep 1899", place:"Stepney", gro:"1c / 660"}, ev:["index","tree"],
      kids:[{id:"elsie", s:"possible", ev:["tree"]}]},
    {id:"f20", a:"alfred", b:"honora", st:"likely", reg:{q:"Jan to Mar 1870", place:"Poplar", gro:"1c / 878"}, ev:["index","tree"],
      kids:[{id:"edith", s:"likely", ev:["tree","index"]}]},
    {id:"f21", a:"james", b:"honor", st:"likely", reg:{q:"Oct to Dec 1839", place:"East Stonehouse, Devon", gro:"9 / 377"}, ev:["index","census"],
      kids:[{id:"prothesa_o", s:"likely", ev:["census"]},{id:"honora", s:"possible", ev:["tree"]}]},
    {id:"f22", a:"ann", kids:[{id:"honor", s:"possible", ev:["tree"]}]},
    {id:"f23", a:"charles_s", b:"catherine", st:"likely", reg:{q:"Oct to Dec 1852", place:"Bermondsey", gro:"1d / 91"}, ev:["index"],
      kids:[{id:"henry", s:"likely", ev:["index","tree"]}]},
    {id:"f24", a:"james_d", b:"chasity", ev:["parish"], kids:[{id:"catherine", s:"likely", ev:["parish"]}]},
    {id:"f25", a:"robert_y", b:"sarah_c", st:"possible", rel:"Marriage on 11 Feb 1793 at St Leonard, Shoreditch, from the old export. Not independently checked.", ev:["tree","parish"], kids:[{id:"james_d", s:"likely", ev:["parish"]}]},
    {id:"f26", a:"robert_e", b:"ann_d", ev:["parish"], kids:[{id:"robert_y", s:"likely", ev:["parish"]},{id:"george_d", s:"likely", ev:["parish"]}]},
    {id:"f27", a:"christopher", b:"mary_k", st:"unverified", rel:"Portsea marriage on 17 April 1815 reported by the old export. Needs verification.", ev:["tree"], kids:[{id:"charles_s", s:"possible", ev:["tree"]}]},
    {id:"f28", a:"edward", b:"susannah", st:"possible", rel:"1833 Whitechapel marriage lead from the old export.", ev:["tree"], kids:[{id:"alfred", s:"possible", ev:["tree"]}]},
    {id:"f29", a:"hugh", b:"elizabeth_c", st:"likely", rel:"Married 5 June 1797, St Giles, Chalfont St Giles, Buckinghamshire.", ev:["parish"], kids:[{id:"susannah", s:"possible", ev:["tree"]}]},
    {id:"f30", a:"wootton", b:"susannah_c", st:"possible", ev:["tree"], kids:[{id:"elizabeth_c", s:"possible", ev:["tree"]}]},
    {id:"f31", a:"joseph_c", b:"ann_b", st:"possible", ev:["tree"], kids:[{id:"hugh", s:"possible", ev:["tree"]}]},
    {id:"f32", a:"hew", kids:[{id:"joseph_c", s:"unverified", ev:["tree"]}]},
    {id:"f33", a:"william_j", b:"maryann_j", st:"possible", ev:["tree"], kids:[{id:"harriett", s:"possible", ev:["tree"]}]},
    {id:"f34", a:"mary_j", kids:[{id:"maryann_j", s:"unverified", ev:["tree"]}]}
  ],
  /* Lists shown on the Lines tab. Each group is a family line, split by generation. */
  lines: [
    {title:"Carl's household", gens:[["Carl and partners",["carl","caley","jen"]],["Children",["bryony","ben","jessica"]],["Carl's brother's family",["stuart","jennifer","austin","parker"]]]},
    {title:"Jones line", gens:[["Parents",["lawrence"]],["Lawrence's siblings",["michael","pat","peter","linda","janet"]],["Cousins",["david_j","susan","lisa","andrew","kerryanne"]],["Grandparents",["john","lilian"]],["Great-grandparents",["harriett","reginald","eleanor"]],["Harriett's possible parents (old export, unverified)",["william_j","maryann_j","mary_j"]]]},
    {title:"Nott, Scotten, Day and Ayres line", gens:[["Mum and uncle",["trudi","jeremy","michaela","danuta","daniel","amy","alicja"]],["Grandparents",["alan","coral"]],["Great-grandparents",["albert","elsie"]],["Alan's brother",["david_n","colleen"]],["Scotten, Day and Ayres",["henry","edith","alfred","honora","prothesa_o","james","honor","ann"]]]},
    {title:"Clark, Hankins and Wells line", gens:[["Coral's parents",["george","stella","arthur"]],["Stella's parents and brothers",["percy","gertrude","charley","donald","sam"]]]},
    {title:"Scotten and Dodshon line (Woolwich, Kent)", gens:[["Henry's possible parents",["charles_s","catherine"]],["Catherine's parents",["james_d","chasity"]],["James's parents",["robert_y","sarah_c"]],["Robert's parents and brother",["robert_e","ann_d","george_d"]],["Charles's possible parents",["christopher","mary_k"]]]},
    {title:"Day and Clisby line", gens:[["Alfred Day's possible parents",["edward","susannah"]],["Susannah's possible parents",["hugh","elizabeth_c"]],["Further back (provisional)",["wootton","susannah_c","joseph_c","ann_b","hew"]]]},
    {title:"Griffin and Adams (Caley's family)", gens:[["Parents",["robin","eileen"]],["Brothers and sister",["aaron","wayne","kerry"]]]}
  ],
  /* Changes made by Claude (the tree's history before the in-page log). Newest edits made on the page are logged separately. */
  history: [
    {at:"2026-12-09T08:55:00Z", by:"Claude", what:"FreeBMD checks for the Scotten and Dodshon marriage and Henry's birth", note:"Charles Scotten and Catherine Dodshon are the only matching names on Bermondsey 1d 91 (Dec 1852). Henry James is the only such birth in 1870. Both stay likely until the certificates."},
    {at:"2026-12-09T07:50:00Z", by:"Claude", what:"Added the official GRO birth index entry for Henry James Scotten", note:"Stepney, Apr to Jun 1870, 1C / 494 Occasional Copy A, mother indexed as Dodshom. FreeBMD page 495 kept as a separate source. Henry to Catherine Dodshon now likely. Charles Scotten still unproven as father."},
    {at:"2026-12-09T07:20:00Z", by:"Claude", what:"Merged the Scotten, Dodshon, Clisby, Hankins and Jones findings", note:"New Woolwich Dodshon line, Clisby line, Donald Hankins with his POW record, Henry Scotten's birth registration and Harriett Jones's possible parents. Added a parish transcription label and a source link box on each fact."},
    {at:"2026-12-09T06:16:00Z", by:"Claude", what:"Built the first family tree page", note:"Carl, Caley, the children and Maggie."},
    {at:"2026-12-09T06:30:00Z", by:"Claude", what:"Rebuilt the tree around Carl's family data", note:"47 people. Likely and possible links marked."},
    {at:"2026-12-09T06:47:00Z", by:"Claude", what:"Added Carl's second set of information", note:"Ancestors back to Ann Toms, registration quarters and GRO references, three evidence labels, name variants. Living relatives' dates hidden."},
    {at:"2026-12-09T06:47:00Z", by:"Claude", what:"Built the chart and family lines views"},
    {at:"2026-12-09T06:53:00Z", by:"Claude", what:"Added the 1881 census lead to the Day profiles", note:"Alfred R Day, Prothesia H and their children, Poplar."},
    {at:"2026-12-09T07:05:00Z", by:"Claude", what:"Merged the Ayres, Dodd, Day and Scotten findings", note:"1839 marriage index, 1841 census, the two children named Prothesa Ayres kept separate, death entries for Prothesa Honora and Prothesa Edith."},
    {at:"2026-12-09T07:05:00Z", by:"Claude", what:"Added editing on the page and this change log"},
    {at:"2026-12-09T07:15:00Z", by:"Claude", what:"Added more life details to Carl's profile", note:"Family, home town, career and lodge, all self-reported by Carl. No money, health or work-search details."},
    {at:"2026-12-09T07:10:00Z", by:"Claude", what:"Corrected Bryony's mother to Jennifer Weirich, now Stratton", note:"Carl's ex partner, not married. Kept separate from Jennifer Clark."}
  ],
  research: [
    "Order Henry James Scotten's Stepney birth certificate from the GRO, 1C / 494, Occasional Copy A. The index points to Catherine Dodshon as his mother (indexed Dodshom). The certificate should name his father, which is the missing proof for Charles Scotten.",
    "Find the elder Robert Dodshon and Ann's marriage or other Woolwich records before 1765. Test the Deptford candidate (Robert Dodson, baptised January 1726/27) with evidence before linking him.",
    "Check the Shoreditch marriage of Robert Dodshon and Sarah Crawford, 11 February 1793 (P91/LEN/A/01/Ms 7498/17). It comes from the old export and is unchecked.",
    "Verify the Clisby parent links at Chalfont St Giles. Do not extend the direct tree to Hew Clizby (1707) without records.",
    "Check Christopher Scotten and Mary Kinniment's reported Portsea marriage of 17 April 1815.",
    "Find out more about Donald and Sam Hankins (separate people, same birth date in the export, so possibly twins). Check which of them the POW record fits. The export also lists Joan (born 1914), Muriel and Pauline Hankins as Percy and Gertrude's children, which is not yet added.",
    "Check the Mary Jones (about 1799) to Mary Ann Jones (about 1857) link. The age gap makes it very unlikely.",
    "Check Elsie's 1900 Romford birth record, GRO 4a / 551, for Henry James Scotten and Prothesa Edith Day. This is the key link to the older maternal line.",
    "Check John and Lilian's 1946 marriage certificate, GRO 7a / 1159, for John's full name and both fathers' names.",
    "Check George and Stella's 1934 marriage certificate, GRO 2a / 126, for George's full name, age, occupation and father.",
    "Check Percy and Gertrude's 1908 marriage certificate, GRO 2a / 558, for both fathers' names.",
    "Check the 1846 St Luke's birth record, GRO 2 / 295, for Prothesa Honor Ayres's parents.",
    "Get the full 1839 East Stonehouse marriage entry, GRO 9 / 377, to identify Honor Dodd's father and narrow the baptism search for Honor and the Ann Toms link.",
    "Check James Ayres's possible 1846 Stoke Damerel death, GRO 9 / 254, for age or occupation.",
    "Identify Stella's other brother.",
    "Ask Jeremy for Alan's and George's lodge names or numbers, and whether he recognises the apron."
  ]
};
