/* Family tree data. This is the one place to edit.
   Served behind the hub login like every other file.

   PEOPLE: one profile per person. Leave anything unknown out.
     birth    = birth surname, later = later names
     b, d     = dates exactly as known (a full date like "17 August 1985" also shows an age if no d)
     facts    = {t:text, by:"who says so", s:"family" | "likely" | "possible" | "unverified" | ""}
     notes    = research notes
     src      = {l:label, u:link}
     hide:true hides someone from the tree without deleting them
   FAMILIES: one entry per couple (or one parent) and their children.
     a, b     = partners (b can be left out)
     st       = how sure the couple link is: "likely", "possible" or "" (settled)
     kids     = {id, s} where s is how sure the parent link is (same words)
   Status words show on the page: likely and possible links are drawn dashed. */
window.FAMILY = {
  root: "carl",
  people: [
    /* Carl's household */
    {id:"carl", name:"Carl", full:"Carl Jones", rel:"Root person",
      facts:[
        {t:"Member of Lenne Lodge in King's Lynn. Has served as Inner Guard and Assistant Secretary.", by:"Carl"},
        {t:"Has a Master Mason apron he believes belonged to Alan Nott's father, likely Albert E. Nott. Owner not confirmed. See Albert E. Nott and George W. Clark.", by:"Carl", s:"unverified"}
      ]},
    {id:"caley", full:"Caley Jones", birth:"Griffin", b:"17 August 1985", name:"Caley"},
    {id:"ben", name:"Ben", full:"Benjamyn Thomas Jones", b:"31 March 2008",
      facts:[{t:"Girlfriend Nomeda lives with the family.", by:"Carl"}]},
    {id:"jessica", name:"Jessica", full:"Jessica Faith Jones", b:"17 November 2009"},
    {id:"jen", name:"Jen", full:"Jen Stratton", birth:"Weirich", facts:[{t:"Bryony's mother. Carl gave her name as Jen Stratton, formerly Weirich.", by:"Carl"}]},
    {id:"bryony", name:"Bryony", full:"Bryony Dawn Stratton", birth:"Weirich", later:"Stratton", b:"30 April 2002",
      facts:[{t:"Born Bryony Dawn Weirich, now Bryony Dawn Stratton.", by:"Carl"}]},

    /* Carl's parents and brother */
    {id:"lawrence", name:"Lawrence", full:"Lawrence Charles Jones", b:"1 July 1952", place:"Torquay, Devon",
      facts:[{t:"Born and lived in Torquay, Devon.", by:"Carl"}]},
    {id:"trudi", name:"Trudi", full:"Trudi Jones", b:"11 June 1957", place:"Ilford, East London",
      facts:[
        {t:"Born in Ilford, East London. The family later moved to Devon.", by:"Family", s:"family"},
        {t:"Confirmed the Hankins family names (Stella's parents and brother).", by:"Trudi"},
        {t:"She and her nan remembered Ladies' Nights in Devon.", by:"Carl"}
      ]},
    {id:"stuart", name:"Stuart", full:"Stuart Nicholas Jones", facts:[{t:"Lives in Australia with his family.", by:"Carl"}]},
    {id:"jennifer", name:"Jennifer", full:"Jennifer Clark", birth:"Clark",
      notes:["No family connection has been established between Jennifer Clark and Coral Stella Clark. Keep them as separate Clark families."]},
    {id:"austin", name:"Austin", full:"Austin", facts:[{t:"Born in Australia.", by:"Carl"}]},
    {id:"parker", name:"Parker", full:"Parker", facts:[{t:"Born in Australia.", by:"Carl"}]},

    /* Maternal grandparents and their children */
    {id:"alan", name:"Alan", full:"Alan J. Nott", b:"Jul to Sep 1928 (registered)", place:"Romford",
      facts:[
        {t:"Birth registered Jul to Sep 1928, Romford. Mother's maiden name Scotten. GRO reference 4a / 788.", by:"FreeBMD birth index"},
        {t:"Married Coral Stella Clark in Ilford in 1955.", by:"Marriage index"},
        {t:"Named with Coral as the new management of the Thatched Tavern, Maidencombe, Devon (opening 29 March 1972). Also named at the pub in April 1973 and April 1974.", by:"Herald Express adverts"},
        {t:"Worshipful Master of a London lodge. Lodge name and number unknown. A Devon lodge membership is not verified.", by:"Jeremy Nott", s:"family"}
      ],
      src:[{l:"Herald Express archive", u:"https://www.britishnewspaperarchive.com/search-newspapers/results?names=Alan+Nott&newspaper=torbay+express+and+south+devon+echo&sid=119"},
           {l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"coral", name:"Coral", full:"Coral Stella Clark", birth:"Clark",
      facts:[
        {t:"Married Alan J. Nott in Ilford in 1955.", by:"Marriage index"},
        {t:"Named with Alan as the new management of the Thatched Tavern, Maidencombe, Devon (opening 29 March 1972).", by:"Herald Express adverts"},
        {t:"Parents are likely George W. Clark and Stella Gertrude Hankins.", by:"Marriage index and family", s:"likely"}
      ],
      src:[{l:"Herald Express archive", u:"https://www.britishnewspaperarchive.com/search-newspapers/results?names=Alan+Nott&newspaper=torbay+express+and+south+devon+echo&sid=119"}]},
    {id:"jeremy", name:"Jeremy", full:"Jeremy Nott", rel:"Maternal uncle",
      facts:[
        {t:"Says he is a Worshipful Brother, has served as Worshipful Master and is in the Province of Hertfordshire.", by:"Jeremy", s:"family"},
        {t:"Says his dad, Alan Nott, was also a Worshipful Master in a London lodge.", by:"Jeremy", s:"family"}
      ],
      notes:["Ask Jeremy for Alan's and George's lodge names or numbers, and whether he recognises the apron."]},
    {id:"michaela", name:"Michaela", full:"Michaela",
      notes:["Carl also remembers the name as Migaela. Exact spelling unknown.",
             "Research note: Carl remembers a Sicilian connection and a name sounding like Vito on Michaela's side. Spelling and relationship unknown."]},
    {id:"daniel", name:"Daniel", full:"Daniel"},
    {id:"amy", name:"Amy", full:"Amy"},
    {id:"danuta", name:"Danuta", full:"Danuta"},
    {id:"alicja", name:"Alicja", full:"Alicja"},

    /* Alan Nott's parents and brother */
    {id:"david_n", name:"David", full:"David C. Nott", b:"Apr to Jun 1929 (registered)", place:"Romford",
      rel:"Alan's brother (Nott family)",
      facts:[
        {t:"Strong record match for Alan's brother David. Birth registered Apr to Jun 1929, Romford. Mother's maiden name Scotten. GRO reference 4a / 892.", by:"FreeBMD birth index", s:"likely"},
        {t:"He and his wife Colleen live in Canada.", by:"Carl", s:"family"}
      ],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"colleen", name:"Colleen", full:"Colleen", facts:[{t:"Lives in Canada with David.", by:"Carl", s:"family"}]},
    {id:"albert", name:"Albert", full:"Albert E. Nott",
      facts:[
        {t:"Likely father of Alan and David. Married Elsie W. Scotten, Jan to Mar 1926, Romford. GRO reference 4a / 693.", by:"FreeBMD marriage index", s:"likely"},
        {t:"Carl believes his Master Mason apron belonged to Albert. Not confirmed. Albert's Masonic membership and lodge are unverified.", by:"Carl", s:"unverified"}
      ],
      notes:["Middle name unknown. Get the 1926 marriage certificate to check ages and fathers' names."],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},
    {id:"elsie", name:"Elsie", full:"Elsie W. Scotten", birth:"Scotten",
      facts:[
        {t:"Carl remembers that Alan's mother was called Elsie.", by:"Carl", s:"family"},
        {t:"Candidate birth 1: Elsie Winifred Scotten, Jul to Sep 1900, Romford, GRO 4a / 551 (the likelier one).", by:"FreeBMD birth index", s:"likely"},
        {t:"Candidate birth 2: Elsie Winifred Scotten, Apr to Jun 1909, West Ham, GRO 4a / 392.", by:"FreeBMD birth index", s:"possible"}
      ],
      notes:["Keep both birth entries until the 1926 marriage certificate shows her age."],
      src:[{l:"FreeBMD", u:"https://www.freebmd.org.uk/search"}]},

    /* Coral Clark's parents and the Hankins line */
    {id:"george", name:"George", full:"George W. Clark", birth:"Clark",
      facts:[
        {t:"Likely father of Coral Stella Clark. Jeremy called him Alan's father-in-law, and Carl also remembers him as Coral's dad.", by:"Jeremy and Carl", s:"likely"},
        {t:"Appears with Stella G. Hankins on the same marriage index page, Oct to Dec 1934, Surrey North Eastern. GRO reference 2a / 126. The index spells it Clark. Jeremy's old message used Clarke.", by:"FreeBMD marriage index", s:"likely"},
        {t:"Says George had served as Worshipful Master. May be the grandfather Jeremy meant when he said his dad and grandfather belonged to London lodges.", by:"Jeremy", s:"family"},
        {t:"The Stage, 4 March 1920, page 17, mentions a George Clark being passed to the second degree. Not linked to this George W. Clark. Research lead only.", by:"The Stage", s:"unverified"},
        {t:"Another possible owner of the Master Mason apron on this side of the family.", by:"Carl", s:"unverified"}
      ],
      notes:["Full middle name unknown. Get the 1934 marriage certificate to check his full name, age, occupation and father's name."],
      src:[{l:"FreeBMD marriage index", u:"https://www.freebmd.org.uk/cgi/search.pl?start=1920&type=Marriages&eq=4&end=1960&sq=1&given=Stella&surname=Hankins"}]},
    {id:"stella", name:"Stella", full:"Stella Gertrude Hankins", birth:"Hankins", later:"Stella Clark, later Stella Wilcox",
      facts:[
        {t:"Became Stella Clark, then Stella Wilcox.", by:"Carl and family", s:"family"},
        {t:"Carl remembers visiting Stella and Arthur at 66 St Anne's Road, Babbacombe.", by:"Carl"},
        {t:"Carl remembers at least one other brother besides Charley, possibly a prisoner of war. Name and military history unknown.", by:"Carl", s:"family"}
      ],
      notes:["Identify Stella's other brother and check the Hankins brothers' military records."],
      src:[{l:"FreeBMD marriage index", u:"https://www.freebmd.org.uk/cgi/search.pl?start=1920&type=Marriages&eq=4&end=1960&sq=1&given=Stella&surname=Hankins"}]},
    {id:"arthur", name:"Arthur", full:"Arthur Wilcox", rel:"Stella's later husband",
      facts:[
        {t:"Wrote a book about a moon rocket. Carl has copies.", by:"Carl"},
        {t:"Also wrote about family money. A catalogued title is Talking About Money: An Ordinary Family Discusses Everyday Problems.", by:"Book listing"},
        {t:"Carl remembers Arthur may have been a professor.", by:"Carl", s:"unverified"}
      ],
      src:[{l:"Book listing", u:"https://www.goodreads.com/book/show/235548763-talking-about-money"}]},
    {id:"percy", name:"Percy", full:"Percy Samuel C. Hankins", b:"1887 (provisional match)", place:"Paddington",
      facts:[
        {t:"Provisional birth match: Paddington, 1887.", by:"FreeBMD", s:"possible"},
        {t:"Married Gertrude Constance Wells, registered Croydon 1908.", by:"Marriage index"},
        {t:"Carl's great-great-grandfather. Earliest generation identified so far.", by:"Carl"}
      ],
      notes:["Verify the provisional birth entry before adding his parents."],
      src:[{l:"Marriage index", u:"https://www.freebmd2.org.uk/6b188fdffc20a186ef115f2f/5fGRTkpTWalrEum3SrSa1Q/same_page_entries"}]},
    {id:"gertrude", name:"Gertrude", full:"Gertrude Constance Wells", birth:"Wells", b:"1884 (provisional match)", place:"Kensington",
      facts:[
        {t:"Provisional birth match: Kensington, 1884.", by:"FreeBMD", s:"possible"},
        {t:"Carl's great-great-grandmother. Earliest generation identified so far.", by:"Carl"}
      ],
      notes:["Verify the provisional birth entry before adding her parents."],
      src:[{l:"Marriage index", u:"https://www.freebmd2.org.uk/6b188fdffc20a186ef115f2f/5fGRTkpTWalrEum3SrSa1Q/same_page_entries"}]},
    {id:"charley", name:"Charley", full:"Charles Hankins", later:"Known as Charley",
      facts:[{t:"Lost his legs in the war.", by:"Family", s:"family"}],
      notes:["Carl remembers at least one other brother of Stella and Charley. See Stella."]},

    /* Paternal Jones line */
    {id:"john", name:"John", full:"John Jones"},
    {id:"lillian", name:"Lillian", full:"Lillian", notes:["Maiden name unknown."]},
    {id:"michael", name:"Michael", full:"Michael"},
    {id:"pat", name:"Pat", full:"Pat"},
    {id:"peter", name:"Peter", full:"Peter"},
    {id:"linda", name:"Linda", full:"Linda"},
    {id:"janet", name:"Janet", full:"Janet"},
    {id:"david_j", name:"David", full:"David", rel:"Carl's cousin (Jones family)"},
    {id:"susan", name:"Susan", full:"Susan", facts:[{t:"Has three sons. Names unknown.", by:"Family", s:"family"}]},
    {id:"lisa", name:"Lisa", full:"Lisa", facts:[{t:"Has one daughter and one son. Names unknown.", by:"Family", s:"family"}]},
    {id:"andrew", name:"Andrew", full:"Andrew", rel:"Lawrence's cousin",
      notes:["Exact line connecting Andrew to Lawrence is unknown, so he is not yet placed on the tree."]},
    {id:"kerryanne", name:"Kerry-Anne", full:"Kerry-Anne", notes:["May be Andrew's daughter. Provisional."]},

    /* Caley's Griffin and Adams family */
    {id:"robin", name:"Robin", full:"Robin Griffin", facts:[{t:"The family is associated with King's Lynn.", by:"Carl"}]},
    {id:"eileen", name:"Eileen", full:"Eileen Griffin", birth:"Adams", later:"Griffin",
      facts:[{t:"Married name Griffin, maiden surname Adams.", by:"Carl"}]},
    {id:"aaron", name:"Aaron", full:"Aaron"},
    {id:"wayne", name:"Wayne", full:"Wayne"},
    {id:"kerry", name:"Kerry", full:"Kerry", rel:"Caley's sister"}
  ],
  families: [
    {id:"f1", a:"lawrence", b:"trudi", kids:[{id:"carl"},{id:"stuart"}]},
    {id:"f2", a:"stuart", b:"jennifer", kids:[{id:"austin"},{id:"parker"}]},
    {id:"f3", a:"carl", b:"caley", kids:[{id:"ben"},{id:"jessica"}]},
    {id:"f4", a:"carl", b:"jen", kids:[{id:"bryony"}]},
    {id:"f5", a:"robin", b:"eileen", kids:[{id:"caley"},{id:"aaron"},{id:"wayne"},{id:"kerry"}]},
    {id:"f6", a:"alan", b:"coral", date:"Married Ilford, 1955 (marriage index)", kids:[{id:"trudi"},{id:"jeremy"}]},
    {id:"f7", a:"jeremy", b:"michaela", kids:[{id:"daniel"},{id:"amy"}]},
    {id:"f8", a:"jeremy", b:"danuta", kids:[{id:"alicja"}]},
    {id:"f9", a:"albert", b:"elsie", st:"likely", date:"Married Jan to Mar 1926, Romford. GRO 4a / 693", kids:[{id:"alan", s:"likely"},{id:"david_n", s:"likely"}]},
    {id:"f10", a:"david_n", b:"colleen", kids:[]},
    {id:"f11", a:"george", b:"stella", st:"likely", date:"Marriage index Oct to Dec 1934, Surrey North Eastern. GRO 2a / 126", kids:[{id:"coral", s:"likely"}]},
    {id:"f12", a:"stella", b:"arthur", date:"Later marriage", kids:[]},
    {id:"f13", a:"percy", b:"gertrude", date:"Married Croydon, 1908 (marriage index)", kids:[{id:"stella"},{id:"charley"}]},
    {id:"f14", a:"john", b:"lillian", kids:[{id:"lawrence"},{id:"michael"},{id:"peter"},{id:"linda"},{id:"janet"}]},
    {id:"f15", a:"michael", b:"pat", kids:[{id:"david_j"},{id:"susan"},{id:"lisa"}]},
    {id:"f16", a:"andrew", kids:[{id:"kerryanne", s:"possible"}]}
  ],
  research: [
    "Get George and Stella's 1934 marriage certificate to check George's full name, age, occupation and father's name.",
    "Get Albert and Elsie's 1926 marriage certificate to check ages and fathers' names, and to tell the two Elsie birth entries apart.",
    "Ask Jeremy for Alan's and George's lodge names or numbers, and whether he recognises the apron.",
    "Verify the provisional birth entries for Percy and Gertrude before adding their parents.",
    "Identify Stella's other brother and check the Hankins brothers' military records."
  ]
};
