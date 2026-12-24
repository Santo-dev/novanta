/* Matchs joués et à venir de tous les clubs, relevés sur ESPN le 24 décembre 2026 (fin octobre à fin février).
   id | compétition | date UTC | état | stade | domicile | score | extérieur | score | mention (H heure à confirmer, P tirs au but) | noms des clubs hors championnats suivis */
window.PARCOURS = `
401875036|ita.1|2026-10-25T11:30Z|post|San Siro|110|2|109|1|
401878963|bel.1|2026-10-25T12:30Z|post|Cegeka Arena|938|2|559|1|
401874952|ita.1|2026-10-25T14:00Z|post|Stadio Luigi Ferraris|3263|1|17530|0|
401874972|ita.1|2026-10-25T14:00Z|post|New Balance Arena|105|4|4057|4|
401899582|ita.2|2026-10-25T14:00Z|post|Stadio Renzo Barbera|2923|2|3988|1|
401878964|bel.1|2026-10-25T15:00Z|post|Jan Breydel Stadium|570|3|936|2|
401899584|ita.2|2026-10-25T16:15Z|post|Stadio Marcantonio Bentegodi|119|1|3956|1|
401874772|ita.1|2026-10-25T17:00Z|post|Via Del Mare|113|0|111|2|
401878962|bel.1|2026-10-25T17:30Z|post|Ghelamco Arena|3611|4|441|0|
401878961|bel.1|2026-10-25T18:15Z|post|Stade Joseph Marien|5807|5|3610|2|
401874779|ita.1|2026-10-25T19:45Z|post|Stadio Friuli|118|0|103|2|
401874980|ita.1|2026-10-27T17:30Z|post|Mapei Stadium|3997|2|112|6|
401899578|ita.2|2026-10-27T18:00Z|post|Stadio Ciro Vigorito|4059|1|3257|1|
401899579|ita.2|2026-10-27T19:00Z|post|Stadio Cino e Lillo Del Duca|3346|2|2734|0|
401899573|ita.2|2026-10-27T19:00Z|post|Stadio Danilo Martelli|3991|0|4050|2|
401899576|ita.2|2026-10-27T19:00Z|post|Estadio Dino Manuzzi|3337|2|2574|1|
401899570|ita.2|2026-10-27T19:00Z|post|Comunale Aldo Gastaldi|11137|1|4055|1|
401899574|ita.2|2026-10-27T19:00Z|post|Romeo Menti di Vicenza|120|1|2573|2|
401899572|ita.2|2026-10-27T19:00Z|post|Euganeo|3952|2|11139|0|
401874780|ita.1|2026-10-27T19:45Z|post|Olimpico|104|4|2925|2|
401874786|ita.1|2026-10-27T19:45Z|post|Stadio Olimpico Grande Torino|239|1|2572|3|
401874773|ita.1|2026-10-28T17:30Z|post|Stadio Pier Luigi Penzo|17530|0|110|2|
401874993|ita.1|2026-10-28T17:30Z|post|San Siro|103|2|107|4|
401874965|ita.1|2026-10-28T17:30Z|post|Ennio Tardini|115|0|118|0|
401899571|ita.2|2026-10-28T18:00Z|post|Arena Garibaldi - Stadio Romeo Anconetani|3956|3|2923|3|
401899577|ita.2|2026-10-28T19:00Z|post|Dei Marmi|3988|2|3345|1|
401899575|ita.2|2026-10-28T19:00Z|post|Romeo Menti di Castellammare|3975|0|119|1|
401874988|ita.1|2026-10-28T19:45Z|post|Stadio Luigi Ferraris|3263|2|111|0|
401874799|ita.1|2026-10-28T19:45Z|post|U-Power Stadium|4007|1|114|4|
401874976|ita.1|2026-10-29T17:30Z|post|Stadio Benito Stirpe|4057|5|113|1|
401874969|ita.1|2026-10-29T19:45Z|post|Stadio Artemio Franchi|109|2|105|2|
401878956|bel.1|2026-10-30T19:45Z|post|Elindus Arena|4691|2|570|4|
401874798|ita.1|2026-10-31T14:00Z|post|Renato Dall'Ara|107|2|4007|1|
401899566|ita.2|2026-10-31T14:00Z|post|Stadio Giovanni Zini|4050|2|4059|0|
401899563|ita.2|2026-10-31T14:00Z|post|Alberto Braglia|2573|1|3991|1|
401899560|ita.2|2026-10-31T14:00Z|post|Stadio Druso|11139|1|3337|1|
401878958|bel.1|2026-10-31T15:00Z|post|AFAS Stadion|7879|1|938|0|
401899567|ita.2|2026-10-31T16:15Z|post|Stadio Nicola Ceravolo|3257|1|3952|1|
401874990|ita.1|2026-10-31T17:00Z|post|Stadio Friuli|118|2|104|5|
401878953|bel.1|2026-10-31T17:15Z|post|Stade Maurice Dufrasne|559|1|5786|1|
401899561|ita.2|2026-10-31T18:30Z|post|Stadio Luigi Ferraris|2734|2|11137|0|
401874795|ita.1|2026-10-31T19:45Z|post|San Siro|103|3|110|1|
401878960|bel.1|2026-10-31T19:45Z|post|Lotto Park|441|4|606|1|
401878957|bel.1|2026-10-31T19:45Z|post|Freethielstadion|13450|1|5807|2|
401875002|ita.1|2026-11-01T11:30Z|post|Giuseppe Sinigaglia|2572|1|17530|0|
401878959|bel.1|2026-11-01T12:30Z|post|Jan Breydel Stadium|3610|2|17544|1|
401874983|ita.1|2026-11-01T14:00Z|post|Olimpico|112|2|2925|1|
401874782|ita.1|2026-11-01T14:00Z|post|Stadio Benito Stirpe|4057|2|239|0|
401899569|ita.2|2026-11-01T14:00Z|post|Stadio Città di Arezzo|3345|0|3346|0|
401899565|ita.2|2026-11-01T14:00Z|post|Stadio Carlo Castellani - Computer Gross Arena|2574|2|3975|2|
401899568|ita.2|2026-11-01T14:00Z|post|Partenio|4055|2|3956|0|
401878952|bel.1|2026-11-01T15:00Z|post|Daio Wasabi Stayen Stadium|936|1|5579|2|
401899564|ita.2|2026-11-01T16:15Z|post|Stadio Marcantonio Bentegodi|119|3|3988|0|
401874968|ita.1|2026-11-01T17:00Z|post|Via Del Mare|113|1|3263|2|
401878954|bel.1|2026-11-01T17:30Z|post|Soeverein Stadion|22269|2|3611|0|
401878955|bel.1|2026-11-01T18:15Z|post|Stade du Pays de Charleroi|3616|5|131235|2|
401899562|ita.2|2026-11-01T18:30Z|post|Stadio Renzo Barbera|2923|3|120|1|
401874949|ita.1|2026-11-01T19:45Z|post|Allianz Stadium|111|2|114|0|
401874963|ita.1|2026-11-02T17:30Z|post|Mapei Stadium|3997|2|109|4|
401874971|ita.1|2026-11-02T19:45Z|post|New Balance Arena|105|0|115|3|
401915307|uefa.champions|2026-11-03T20:00Z|post|De Kuip|142|0|110|3||Feyenoord|
401915308|uefa.champions|2026-11-03T20:00Z|post|Old Trafford|360|3|104|2||Man Utd|
401878967|bel.1|2026-11-04T19:30Z|post|Guldensporenstadion|5786|1|7879|3|
401915305|uefa.champions|2026-11-04T20:00Z|post|Stade Bollaert-Delelis|175|1|2572|9||Lens|
401915301|uefa.champions|2026-11-04T20:00Z|post|Estádio do Dragão|437|4|114|1||FC Porto|
401915303|uefa.champions|2026-11-04T20:00Z|post|Philips Stadion|148|1|570|2||PSV|
401915830|uefa.europa.conf|2026-11-05T17:45Z|post|New Balance Arena|105|1|2528|1|||Kairat Almaty
401915534|uefa.europa|2026-11-05T17:45Z|post|San Siro|103|0|622|2|
401915538|uefa.europa|2026-11-05T17:45Z|post|Lotto Park|441|2|2790|0|||RB Salzburg
401915826|uefa.europa.conf|2026-11-05T17:45Z|post|Tammelan Stadion|8169|0|3611|0||KuPS Kuopio|
401915529|uefa.europa|2026-11-05T20:00Z|post|AFAS Stadion|140|1|111|2||AZ Alkmaar|
401915531|uefa.europa|2026-11-05T20:00Z|post|Balaidos|85|1|5807|2||Celta Vigo|
401915820|uefa.europa.conf|2026-11-05T20:00Z|post|Daio Wasabi Stayen Stadium|936|1|620|1|||SK Brann
401899559|ita.2|2026-11-06T19:30Z|post|Stadio Cino e Lillo Del Duca|3346|1|2923|1|
401874815|ita.1|2026-11-06T19:45Z|post|Stadio Pier Luigi Penzo|17530|2|118|1|
401878951|bel.1|2026-11-06T19:45Z|post|Stade Maurice Dufrasne|559|3|13450|0|
401874791|ita.1|2026-11-07T14:00Z|post|Unipol Domus|2925|1|4057|0|
401874811|ita.1|2026-11-07T14:00Z|post|Stadio Olimpico Grande Torino|239|1|113|1|
401899555|ita.2|2026-11-07T14:00Z|post|Romeo Menti di Castellammare|3975|1|3345|0|
401899556|ita.2|2026-11-07T14:00Z|post|Estadio Dino Manuzzi|3337|1|3257|0|
401899552|ita.2|2026-11-07T14:00Z|post|Euganeo|3952|2|2574|2|
401899551|ita.2|2026-11-07T14:00Z|post|Arena Garibaldi - Stadio Romeo Anconetani|3956|2|11139|2|
401899553|ita.2|2026-11-07T16:15Z|post|Stadio Danilo Martelli|3991|0|119|0|
401874974|ita.1|2026-11-07T17:00Z|post|Ennio Tardini|115|1|107|2|
401878949|bel.1|2026-11-07T17:15Z|post|King Power at Den Dreef Stadion|5579|2|7879|0|
401899558|ita.2|2026-11-07T18:30Z|post|Stadio Ciro Vigorito|4059|1|4055|1|
401874803|ita.1|2026-11-07T19:45Z|post|Olimpico|104|3|3997|0|
401878950|bel.1|2026-11-07T19:45Z|post|Bosuilstadion|17544|2|22269|2|
401878948|bel.1|2026-11-07T19:45Z|post|Easi Arena|131235|0|3610|1|
401874810|ita.1|2026-11-08T11:30Z|post|Stadio Diego Armando Maradona|114|1|112|1|
401878946|bel.1|2026-11-08T12:30Z|post|Jan Breydel Stadium|570|1|441|1|
401875018|ita.1|2026-11-08T14:00Z|post|Stadio Luigi Ferraris|3263|1|103|2|
401874800|ita.1|2026-11-08T14:00Z|post|U-Power Stadium|4007|0|105|1|
401899550|ita.2|2026-11-08T14:00Z|post|Comunale Aldo Gastaldi|11137|0|2573|2|
401878945|bel.1|2026-11-08T15:00Z|post|Ghelamco Arena|3611|1|5786|0|
401899557|ita.2|2026-11-08T16:15Z|post|Dei Marmi|3988|0|2734|1|
401874808|ita.1|2026-11-08T17:00Z|post|San Siro|110|2|2572|0|
401878943|bel.1|2026-11-08T17:30Z|post|Stade Joseph Marien|5807|1|938|0|
401878944|bel.1|2026-11-08T18:15Z|post|Daio Wasabi Stayen Stadium|936|4|4691|1|
401899554|ita.2|2026-11-08T18:30Z|post|Romeo Menti di Vicenza|120|1|4050|4|
401875003|ita.1|2026-11-08T19:45Z|post|Stadio Artemio Franchi|109|2|111|2|
401899543|ita.2|2026-11-20T19:30Z|post|Stadio Marcantonio Bentegodi|119|0|3337|2|
401878937|bel.1|2026-11-20T19:45Z|post|Jan Breydel Stadium|3610|1|606|0|
401875056|ita.1|2026-11-21T14:00Z|post|Giuseppe Sinigaglia|2572|2|2925|0|
401874981|ita.1|2026-11-21T14:00Z|post|Olimpico|112|3|113|0|
401899548|ita.2|2026-11-21T14:00Z|post|Stadio Cino e Lillo Del Duca|3346|2|120|2|
401899540|ita.2|2026-11-21T14:00Z|post|Stadio Druso|11139|1|4050|0|
401899542|ita.2|2026-11-21T14:00Z|post|Alberto Braglia|2573|2|3975|0|
401899546|ita.2|2026-11-21T14:00Z|post|Dei Marmi|3988|1|11137|0|
401899541|ita.2|2026-11-21T14:00Z|post|Stadio Luigi Ferraris|2734|3|4059|1|
401878940|bel.1|2026-11-21T15:00Z|post|Stade du Pays de Charleroi|3616|2|936|2|
401899545|ita.2|2026-11-21T16:15Z|post|Stadio Nicola Ceravolo|3257|3|2923|1|
401874967|ita.1|2026-11-21T17:00Z|post|Ennio Tardini|115|1|104|5|
401878939|bel.1|2026-11-21T17:15Z|post|Cegeka Arena|938|3|131235|0|
401899544|ita.2|2026-11-21T18:30Z|post|Stadio Carlo Castellani - Computer Gross Arena|2574|0|3956|1|
401875067|ita.1|2026-11-21T19:45Z|post|Stadio Diego Armando Maradona|114|1|239|0|
401878938|bel.1|2026-11-21T19:45Z|post|Elindus Arena|4691|2|17544|2|
401878935|bel.1|2026-11-21T19:45Z|post|AFAS Stadion|7879|1|570|5|
401875008|ita.1|2026-11-22T11:30Z|post|Allianz Stadium|111|4|17530|0|
401878942|bel.1|2026-11-22T12:30Z|post|Freethielstadion|13450|1|3611|0|
401874960|ita.1|2026-11-22T14:00Z|post|Mapei Stadium|3997|0|3263|2|
401875047|ita.1|2026-11-22T14:00Z|post|Renato Dall'Ara|107|1|118|1|
401899547|ita.2|2026-11-22T14:00Z|post|Partenio|4055|4|3991|1|
401878936|bel.1|2026-11-22T15:00Z|post|Guldensporenstadion|5786|0|5807|1|
401899549|ita.2|2026-11-22T16:15Z|post|Stadio Città di Arezzo|3345|1|3952|1|
401874989|ita.1|2026-11-22T17:00Z|post|San Siro|103|5|4057|1|
401878941|bel.1|2026-11-22T17:30Z|post|Lotto Park|441|1|5579|0|
401878934|bel.1|2026-11-22T18:15Z|post|Soeverein Stadion|22269|1|559|2|
401875001|ita.1|2026-11-22T19:45Z|post|New Balance Arena|105|4|110|4|
401875009|ita.1|2026-11-23T19:45Z|post|U-Power Stadium|4007|3|109|0|
401899536|ita.2|2026-11-24T18:00Z|post|Romeo Menti di Castellammare|3975|1|3257|3|
401899538|ita.2|2026-11-24T19:00Z|post|Estadio Dino Manuzzi|3337|5|3346|1|
401899539|ita.2|2026-11-24T19:00Z|post|Stadio Ciro Vigorito|4059|5|2574|0|
401899530|ita.2|2026-11-24T19:00Z|post|Comunale Aldo Gastaldi|11137|2|119|1|
401899535|ita.2|2026-11-24T19:00Z|post|Romeo Menti di Vicenza|120|0|3988|1|
401899532|ita.2|2026-11-24T19:00Z|post|Stadio Renzo Barbera|2923|4|11139|1|
401915296|uefa.champions|2026-11-24T20:00Z|post|Giuseppe Sinigaglia|2572|1|887|0|||AEK Athens
401915379|uefa.champions|2026-11-24T20:00Z|post|Etihad Stadium|382|2|114|2||Man City|
401899537|ita.2|2026-11-25T18:00Z|post|Stadio Giovanni Zini|4050|0|4055|1|
401899534|ita.2|2026-11-25T19:00Z|post|Stadio Danilo Martelli|3991|3|3345|0|
401899531|ita.2|2026-11-25T19:00Z|post|Arena Garibaldi - Stadio Romeo Anconetani|3956|1|2573|1|
401899533|ita.2|2026-11-25T19:00Z|post|Euganeo|3952|1|2734|2|
401915376|uefa.champions|2026-11-25T20:00Z|post|San Siro|110|2|134|0|||Stuttgart
401915374|uefa.champions|2026-11-25T20:00Z|post|Parc des Princes|160|2|104|2||PSG|
401915292|uefa.champions|2026-11-25T20:00Z|post|Jan Breydel Stadium|570|0|364|3|||Liverpool
401915521|uefa.europa|2026-11-26T17:45Z|post|Georgios Karaiskakis Stadium|435|2|103|4|
401915508|uefa.europa|2026-11-26T17:45Z|post|King Power at Den Dreef Stadion|5807|2|2990|2|||Lech Poznan
401915502|uefa.europa|2026-11-26T20:00Z|post|Allianz Stadium|111|4|617|1|||Omonia
401915806|uefa.europa.conf|2026-11-26T20:00Z|post|Gradski Stadion Banja Luka|20710|2|105|3||Borac|
401915503|uefa.europa|2026-11-26T20:00Z|post|Pankritio Stadium|1010|1|441|3||OFI Crete|
401915804|uefa.europa.conf|2026-11-26T20:00Z|post|Ghelamco Arena|3611|1|2290|1|||Red Star
401915805|uefa.europa.conf|2026-11-26T20:00Z|post|Stadion Poljud|489|0|936|2||Hajduk Split|
401875004|ita.1|2026-11-27T19:45Z|post|Stadio Pier Luigi Penzo|17530|0|107|0|
401878930|bel.1|2026-11-27T19:45Z|post|King Power at Den Dreef Stadion|5579|2|5786|2|
401875081|ita.1|2026-11-28T14:00Z|post|Stadio Benito Stirpe|4057|3|115|0|
401899528|ita.2|2026-11-28T14:00Z|post|Stadio Cino e Lillo Del Duca|3346|2|11137|0|
401899527|ita.2|2026-11-28T14:00Z|post|Dei Marmi|3988|3|3975|1|
401899525|ita.2|2026-11-28T14:00Z|post|Stadio Carlo Castellani - Computer Gross Arena|2574|2|119|2|
401878929|bel.1|2026-11-28T15:00Z|post|Het Kuipje|606|0|131235|2|
401899524|ita.2|2026-11-28T16:15Z|post|Romeo Menti di Vicenza|120|1|3337|1|
401874826|ita.1|2026-11-28T17:00Z|post|Stadio Olimpico Grande Torino|239|1|112|2|
401878932|bel.1|2026-11-28T17:15Z|post|Jan Breydel Stadium|3610|3|7879|1|
401899522|ita.2|2026-11-28T18:30Z|post|Stadio Renzo Barbera|2923|3|4059|0|
401874977|ita.1|2026-11-28T19:45Z|post|San Siro|110|4|3263|0|
401878933|bel.1|2026-11-28T19:45Z|post|Stade du Pays de Charleroi|3616|0|13450|0|
401878931|bel.1|2026-11-28T19:45Z|post|Soeverein Stadion|22269|0|4691|1|
401875031|ita.1|2026-11-29T11:30Z|post|Stadio Friuli|118|1|109|0|
401878926|bel.1|2026-11-29T12:30Z|post|Daio Wasabi Stayen Stadium|936|3|938|3|
401874992|ita.1|2026-11-29T14:00Z|post|Mapei Stadium|3997|0|114|0|
401899520|ita.2|2026-11-29T14:00Z|post|Stadio Druso|11139|0|3991|2|
401899523|ita.2|2026-11-29T14:00Z|post|Alberto Braglia|2573|3|3952|0|
401878928|bel.1|2026-11-29T15:00Z|post|Bosuilstadion|17544|0|441|1|
401899521|ita.2|2026-11-29T16:15Z|post|Stadio Luigi Ferraris|2734|1|4050|2|
401874769|ita.1|2026-11-29T17:00Z|post|Olimpico|104|4|4007|0|
401878927|bel.1|2026-11-29T17:30Z|post|Stade Maurice Dufrasne|559|3|570|1|
401878925|bel.1|2026-11-29T18:15Z|post|Stade Joseph Marien|5807|3|3611|1|
401899529|ita.2|2026-11-29T18:30Z|post|Stadio Città di Arezzo|3345|1|3956|0|
401874994|ita.1|2026-11-29T19:45Z|post|Giuseppe Sinigaglia|2572|3|111|0|
401875095|ita.1|2026-11-30T17:30Z|post|Via Del Mare|113|1|105|2|
401899526|ita.2|2026-11-30T19:30Z|post|Stadio Nicola Ceravolo|3257|2|4055|1|
401875019|ita.1|2026-11-30T19:45Z|post|Unipol Domus|2925|0|103|1|
401912257|ita.coppa_italia|2026-12-01T20:00Z|post|San Siro|110|1|3263|0|
401912495|ita.coppa_italia|2026-12-02T20:00Z|post|Giuseppe Sinigaglia|2572|0|4050|2|
401912261|ita.coppa_italia|2026-12-03T20:00Z|post|Allianz Stadium|111|2|3997|1|
401899511|ita.2|2026-12-04T19:30Z|post|Arena Garibaldi - Stadio Romeo Anconetani|3956|2|2734|0|
401874984|ita.1|2026-12-04T19:45Z|post|Renato Dall'Ara|107|1|104|0|
401874975|ita.1|2026-12-05T14:00Z|post|U-Power Stadium|4007|2|2572|0|
401899513|ita.2|2026-12-05T14:00Z|post|Alberto Braglia|2573|3|3345|0|
401899514|ita.2|2026-12-05T14:00Z|post|Stadio Danilo Martelli|3991|2|3346|2|
401899518|ita.2|2026-12-05T14:00Z|post|Estadio Dino Manuzzi|3337|0|3988|2|
401899512|ita.2|2026-12-05T16:15Z|post|Euganeo|3952|1|120|1|
401875023|ita.1|2026-12-05T17:00Z|post|Stadio Benito Stirpe|4057|4|110|4|
401899515|ita.2|2026-12-05T18:30Z|post|Romeo Menti di Castellammare|3975|2|4059|1|
401874788|ita.1|2026-12-05T19:45Z|post|Stadio Diego Armando Maradona|114|0|113|1|
401875017|ita.1|2026-12-06T11:30Z|post|Stadio Luigi Ferraris|3263|2|239|2|
401875029|ita.1|2026-12-06T14:00Z|post|Olimpico|112|2|105|2|
401899517|ita.2|2026-12-06T14:00Z|post|Stadio Giovanni Zini|4050|1|3257|1|
401899519|ita.2|2026-12-06T14:00Z|post|Partenio|4055|1|11139|1|
401899516|ita.2|2026-12-06T16:15Z|post|Stadio Marcantonio Bentegodi|119|2|2923|2|
401875006|ita.1|2026-12-06T17:00Z|post|Allianz Stadium|111|4|118|0|
401899510|ita.2|2026-12-06T18:30Z|post|Comunale Aldo Gastaldi|11137|1|2574|1|
401874995|ita.1|2026-12-06T19:45Z|post|San Siro|103|1|115|0|
401875011|ita.1|2026-12-07T17:30Z|post|Stadio Pier Luigi Penzo|17530|2|3997|1|
401875107|ita.1|2026-12-07T19:45Z|post|Stadio Artemio Franchi|109|3|2925|1|
401899507|ita.2|2026-12-08T11:30Z|post|Stadio Ciro Vigorito|4059|3|3952|1|
401899502|ita.2|2026-12-08T14:00Z|post|Romeo Menti di Vicenza|120|1|3991|4|
401899506|ita.2|2026-12-08T14:00Z|post|Dei Marmi|3988|2|3956|0|
401899508|ita.2|2026-12-08T16:15Z|post|Stadio Cino e Lillo Del Duca|3346|3|3975|3|
401899500|ita.2|2026-12-08T18:30Z|post|Stadio Luigi Ferraris|2734|1|2573|0|
401915287|uefa.champions|2026-12-08T20:00Z|post|Stadio Diego Armando Maradona|114|2|570|1|
401915288|uefa.champions|2026-12-08T20:00Z|post|Olimpico|104|0|2250|0|||Sporting
401915283|uefa.champions|2026-12-09T17:45Z|post|Estadio La Cartuja|244|0|2572|0||Betis|
401899503|ita.2|2026-12-09T18:00Z|post|Stadio Marcantonio Bentegodi|119|1|4055|0|
401899509|ita.2|2026-12-09T19:00Z|post|Stadio Città di Arezzo|3345|2|3337|1|
401899505|ita.2|2026-12-09T19:00Z|post|Stadio Nicola Ceravolo|3257|3|11137|1|
401899501|ita.2|2026-12-09T19:00Z|post|Stadio Renzo Barbera|2923|2|4050|2|
401899504|ita.2|2026-12-09T19:00Z|post|Stadio Carlo Castellani - Computer Gross Arena|2574|0|11139|2|
401915368|uefa.champions|2026-12-09T20:00Z|post|Signal Iduna Park|124|2|110|1||Dortmund|
401915499|uefa.europa|2026-12-10T17:45Z|post|Giulesti Stadium|13083|1|111|5||Hapoel Be'er|
401915734|uefa.europa.conf|2026-12-10T17:45Z|post|Skonto Stadions|19246|1|105|6||Riga FC|
401915511|uefa.europa|2026-12-10T17:45Z|post|Lotto Park|441|1|7911|4|||Hoffenheim
401915493|uefa.europa|2026-12-10T20:00Z|post|San Siro|103|3|366|0|
401915794|uefa.europa.conf|2026-12-10T20:00Z|post|Stockhorn Arena|3024|2|3611|3||FC Thun|
401915485|uefa.europa|2026-12-10T20:00Z|post|Groupama Stadium|167|2|5807|2||Lyon|
401915630|uefa.europa.conf|2026-12-10T20:00Z|post|Daio Wasabi Stayen Stadium|936|2|139|0|||Ajax
401874775|ita.1|2026-12-11T19:45Z|post|Stadio Friuli|118|2|4057|3|
401878924|bel.1|2026-12-11T19:45Z|post|Cegeka Arena|938|0|5579|2|
401874820|ita.1|2026-12-12T14:00Z|post|Unipol Domus|2925|0|17530|0|
401899493|ita.2|2026-12-12T14:00Z|post|Arena Garibaldi - Stadio Romeo Anconetani|3956|1|3346|1|
401899496|ita.2|2026-12-12T14:00Z|post|Romeo Menti di Castellammare|3975|2|3952|1|
401899495|ita.2|2026-12-12T14:00Z|post|Stadio Danilo Martelli|3991|1|4059|1|
401878923|bel.1|2026-12-12T15:00Z|post|Guldensporenstadion|5786|1|22269|1|
401899498|ita.2|2026-12-12T16:15Z|post|Estadio Dino Manuzzi|3337|0|2923|1|
401874982|ita.1|2026-12-12T17:00Z|post|Via Del Mare|113|0|3997|1|
401878922|bel.1|2026-12-12T17:15Z|post|Easi Arena|131235|2|17544|2|
401899492|ita.2|2026-12-12T18:30Z|post|Stadio Luigi Ferraris|2734|2|120|1|
401874821|ita.1|2026-12-12T19:45Z|post|Giuseppe Sinigaglia|2572|2|107|1|
401878921|bel.1|2026-12-12T19:45Z|post|Freethielstadion|13450|3|3610|0|
401878920|bel.1|2026-12-12T19:45Z|post|Elindus Arena|4691|4|559|2|
401875007|ita.1|2026-12-13T11:30Z|post|Olimpico|112|2|104|1|
401878919|bel.1|2026-12-13T12:30Z|post|Lotto Park|441|3|3616|0|
401874766|ita.1|2026-12-13T14:00Z|post|San Siro|110|3|239|3|
401899490|ita.2|2026-12-13T14:00Z|post|Comunale Aldo Gastaldi|11137|0|3345|1|
401899497|ita.2|2026-12-13T14:00Z|post|Stadio Giovanni Zini|4050|2|3988|2|
401899491|ita.2|2026-12-13T14:00Z|post|Stadio Druso|11139|1|119|0|
401878918|bel.1|2026-12-13T15:00Z|post|Jan Breydel Stadium|570|2|606|1|
401899499|ita.2|2026-12-13T16:15Z|post|Partenio|4055|4|2574|3|
401874761|ita.1|2026-12-13T17:00Z|post|Ennio Tardini|115|1|109|0|
401878916|bel.1|2026-12-13T17:30Z|post|AFAS Stadion|7879|0|5807|4|
401878917|bel.1|2026-12-13T18:15Z|post|Ghelamco Arena|3611|2|936|2|
401899494|ita.2|2026-12-13T18:30Z|post|Alberto Braglia|2573|1|3257|0|
401875028|ita.1|2026-12-13T19:45Z|post|Stadio Diego Armando Maradona|114|1|103|1|
401875032|ita.1|2026-12-14T17:30Z|post|New Balance Arena|105|3|3263|0|
401874783|ita.1|2026-12-14T19:45Z|post|Allianz Stadium|111|1|4007|2|
401912258|ita.coppa_italia|2026-12-15T20:00Z|post|Renato Dall'Ara|107|1|2923|1|
401912251|ita.coppa_italia|2026-12-16T20:00Z|post|Stadio Diego Armando Maradona|114|1|109|1|
401915626|uefa.europa.conf|2026-12-17T20:00Z|post|New Balance Arena|105|4|20301|0|||Mjällby
401915618|uefa.europa.conf|2026-12-17T20:00Z|post|Ghelamco Arena|3611|2|620|0|||SK Brann
401915625|uefa.europa.conf|2026-12-17T20:00Z|post|AIL Arena|7672|2|936|0||FC Lugano|
401875016|ita.1|2026-12-18T17:30Z|post|Stadio Benito Stirpe|4057|2|112|6|
401899484|ita.2|2026-12-18T19:30Z|post|Stadio Marcantonio Bentegodi|119|2|4050|2|
401874996|ita.1|2026-12-18T19:45Z|post|Via Del Mare|113|1|110|5|
401878914|bel.1|2026-12-18T19:45Z|post|Bosuilstadion|17544|1|5579|0|
401874973|ita.1|2026-12-19T14:00Z|post|Mapei Stadium|3997|4|115|1|
401899483|ita.2|2026-12-19T14:00Z|post|Romeo Menti di Castellammare|3975|1|3991|2|
401899481|ita.2|2026-12-19T14:00Z|post|Euganeo|3952|2|3337|0|
401899487|ita.2|2026-12-19T14:00Z|post|Dei Marmi|3988|1|4055|1|
401899488|ita.2|2026-12-19T14:00Z|post|Stadio Ciro Vigorito|4059|4|3956|1|
401899482|ita.2|2026-12-19T14:00Z|post|Romeo Menti di Vicenza|120|0|11139|1|
401878915|bel.1|2026-12-19T15:00Z|post|Freethielstadion|13450|1|7879|1|
401899485|ita.2|2026-12-19T16:15Z|post|Stadio Carlo Castellani - Computer Gross Arena|2574|2|2734|0|
401875044|ita.1|2026-12-19T17:00Z|post|San Siro|103|1|2572|1|
401878913|bel.1|2026-12-19T17:15Z|post|Jan Breydel Stadium|3610|3|4691|3|
401899489|ita.2|2026-12-19T18:30Z|post|Stadio Cino e Lillo Del Duca|3346|0|2573|2|
401874813|ita.1|2026-12-19T19:45Z|post|Olimpico|104|0|111|3|
401878912|bel.1|2026-12-19T19:45Z|post|Stade du Pays de Charleroi|3616|2|938|3|
401878911|bel.1|2026-12-19T19:45Z|post|Soeverein Stadion|22269|3|131235|3|
401874836|ita.1|2026-12-20T11:30Z|post|Stadio Artemio Franchi|109|1|107|3|
401878910|bel.1|2026-12-20T12:30Z|post|Stade Maurice Dufrasne|559|0|441|2|
401874785|ita.1|2026-12-20T14:00Z|post|Stadio Olimpico Grande Torino|239|1|2925|0|
401875118|ita.1|2026-12-20T14:00Z|post|Stadio Pier Luigi Penzo|17530|1|4007|2|
401899486|ita.2|2026-12-20T14:00Z|post|Stadio Nicola Ceravolo|3257|1|3345|1|
401878909|bel.1|2026-12-20T15:00Z|post|Daio Wasabi Stayen Stadium|936|5|5786|1|
401899480|ita.2|2026-12-20T16:15Z|post|Stadio Renzo Barbera|2923|5|11137|0|
401875045|ita.1|2026-12-20T17:00Z|post|Stadio Luigi Ferraris|3263|0|118|2|
401878908|bel.1|2026-12-20T17:30Z|post|Stade Joseph Marien|5807|2|570|2|
401878907|bel.1|2026-12-20T18:15Z|post|Het Kuipje|606|3|3611|2|
401874777|ita.1|2026-12-20T19:45Z|post|New Balance Arena|105|2|114|2|
401928184|ita.super_cup|2026-12-22T20:00Z|post|San Siro|110|1|112|2|
401878906|bel.1|2026-12-26T12:30Z|pre|Jan Breydel Stadium|570|0|3616|0|
401878903|bel.1|2026-12-26T15:00Z|pre|Guldensporenstadion|5786|0|3610|0|
401899478|ita.2|2026-12-26T16:15Z|pre|Partenio|4055|0|3975|0|
401878902|bel.1|2026-12-26T17:15Z|pre|King Power at Den Dreef Stadion|5579|0|606|0|
401878899|bel.1|2026-12-26T19:45Z|pre|Easi Arena|131235|0|13450|0|
401878898|bel.1|2026-12-26T19:45Z|pre|Stade Maurice Dufrasne|559|0|5807|0|
401899473|ita.2|2026-12-27T11:30Z|pre|Alberto Braglia|2573|0|2923|0|
401878901|bel.1|2026-12-27T12:30Z|pre|Lotto Park|441|0|936|0|
401899479|ita.2|2026-12-27T14:00Z|pre|Stadio Città di Arezzo|3345|0|120|0|
401899475|ita.2|2026-12-27T14:00Z|pre|Stadio Giovanni Zini|4050|0|3346|0|
401899477|ita.2|2026-12-27T14:00Z|pre|Stadio Nicola Ceravolo|3257|0|2574|0|
401899474|ita.2|2026-12-27T14:00Z|pre|Stadio Danilo Martelli|3991|0|3952|0|
401899471|ita.2|2026-12-27T14:00Z|pre|Stadio Druso|11139|0|3988|0|
401899470|ita.2|2026-12-27T14:00Z|pre|Comunale Aldo Gastaldi|11137|0|4059|0|
401878905|bel.1|2026-12-27T15:00Z|pre|Cegeka Arena|938|0|22269|0|
401899476|ita.2|2026-12-27T16:15Z|pre|Estadio Dino Manuzzi|3337|0|3956|0|
401878904|bel.1|2026-12-27T17:30Z|pre|Ghelamco Arena|3611|0|17544|0|
401878900|bel.1|2026-12-27T18:15Z|pre|AFAS Stadion|7879|0|4691|0|
401899472|ita.2|2026-12-27T18:30Z|pre|Stadio Luigi Ferraris|2734|0|119|0|
401875057|ita.1|2027-01-02T11:30Z|pre|Unipol Domus|2925|0|3263|0|
401875014|ita.1|2027-01-02T14:00Z|pre|Stadio Artemio Franchi|109|0|112|0|
401875042|ita.1|2027-01-02T14:00Z|pre|Stadio Olimpico Grande Torino|239|0|17530|0|
401875076|ita.1|2027-01-02T17:00Z|pre|Olimpico|104|0|4057|0|
401874986|ita.1|2027-01-02T19:45Z|pre|U-Power Stadium|4007|0|103|0|
401874793|ita.1|2027-01-03T11:30Z|pre|San Siro|110|0|3997|0|
401874830|ita.1|2027-01-03T14:00Z|pre|Giuseppe Sinigaglia|2572|0|113|0|
401874770|ita.1|2027-01-03T14:00Z|pre|Stadio Friuli|118|0|105|0|
401875020|ita.1|2027-01-03T17:00Z|pre|Ennio Tardini|115|0|114|0|
401875000|ita.1|2027-01-03T19:45Z|pre|Renato Dall'Ara|107|0|111|0|
401875126|ita.1|2027-01-05T17:30Z|pre|Stadio Luigi Ferraris|3263|0|4007|0|
401875099|ita.1|2027-01-05T17:30Z|pre|Stadio Pier Luigi Penzo|17530|0|104|0|
401875034|ita.1|2027-01-05T19:45Z|pre|San Siro|103|0|109|0|
401875070|ita.1|2027-01-06T11:30Z|pre|Allianz Stadium|111|0|239|0|
401875087|ita.1|2027-01-06T14:00Z|pre|Stadio Benito Stirpe|4057|0|107|0|
401875033|ita.1|2027-01-06T14:00Z|pre|Via Del Mare|113|0|115|0|
401874843|ita.1|2027-01-06T17:00Z|pre|New Balance Arena|105|0|2572|0|
401874778|ita.1|2027-01-06T19:45Z|pre|Olimpico|112|0|110|0|
401874999|ita.1|2027-01-07T17:30Z|pre|Mapei Stadium|3997|0|118|0|
401874787|ita.1|2027-01-07T19:45Z|pre|Stadio Diego Armando Maradona|114|0|2925|0|
401874794|ita.1|2027-01-09T14:00Z|pre|U-Power Stadium|4007|0|4057|0|
401899463|ita.2|2027-01-09T14:00Z|pre|Euganeo|3952|0|4050|0|
401899466|ita.2|2027-01-09T14:00Z|pre|Romeo Menti di Castellammare|3975|0|2734|0|
401899464|ita.2|2027-01-09T14:00Z|pre|Stadio Danilo Martelli|3991|0|3988|0|
401899467|ita.2|2027-01-09T14:00Z|pre|Estadio Dino Manuzzi|3337|0|2573|0|
401899460|ita.2|2027-01-09T14:00Z|pre|Stadio Druso|11139|0|4059|0|
401899465|ita.2|2027-01-09T14:00Z|pre|Romeo Menti di Vicenza|120|0|11137|0|
401899462|ita.2|2027-01-09T16:15Z|pre|Stadio Renzo Barbera|2923|0|2574|0|
401875089|ita.1|2027-01-09T17:00Z|pre|Olimpico|104|0|103|0|
401899469|ita.2|2027-01-09T18:30Z|pre|Stadio Città di Arezzo|3345|0|119|0|
401874997|ita.1|2027-01-09T19:45Z|pre|Renato Dall'Ara|107|0|3263|0|
401874805|ita.1|2027-01-10T11:30Z|pre|Giuseppe Sinigaglia|2572|0|112|0|
401875046|ita.1|2027-01-10T14:00Z|pre|Stadio Artemio Franchi|109|0|113|0|
401875079|ita.1|2027-01-10T14:00Z|pre|Ennio Tardini|115|0|17530|0|
401899468|ita.2|2027-01-10T14:00Z|pre|Stadio Cino e Lillo Del Duca|3346|0|3257|0|
401899461|ita.2|2027-01-10T16:15Z|pre|Arena Garibaldi - Stadio Romeo Anconetani|3956|0|4055|0|
401875015|ita.1|2027-01-10T17:00Z|pre|Stadio Olimpico Grande Torino|239|0|105|0|
401875035|ita.1|2027-01-10T19:45Z|pre|San Siro|110|0|111|0|
401874854|ita.1|2027-01-11T17:30Z|pre|Unipol Domus|2925|0|3997|0|
401874835|ita.1|2027-01-11T19:45Z|pre|Stadio Friuli|118|0|114|0|
401912496|ita.coppa_italia|2027-01-12T20:00Z|pre|Olimpico|104|0|119|0|
401912252|ita.coppa_italia|2027-01-13T20:00Z|pre|San Siro|103|0|4007|0|
401875129|ita.1|2027-01-15T17:30Z|pre|Ennio Tardini|115|0|110|0|
401899450|ita.2|2027-01-15T19:30Z|pre|Stadio Luigi Ferraris|2734|0|3991|0|
401875030|ita.1|2027-01-15T19:45Z|pre|New Balance Arena|105|0|104|0|
401878896|bel.1|2027-01-15T19:45Z|pre|Freethielstadion|13450|0|570|0|
401874846|ita.1|2027-01-16T14:00Z|pre|Unipol Domus|2925|0|2572|0|
401899457|ita.2|2027-01-16T14:00Z|pre|Stadio Ciro Vigorito|4059|0|3345|0|
401899459|ita.2|2027-01-16T14:00Z|pre|Stadio Cino e Lillo Del Duca|3346|0|11139|0|
401899453|ita.2|2027-01-16T14:00Z|pre|Stadio Carlo Castellani - Computer Gross Arena|2574|0|2573|0|
401899458|ita.2|2027-01-16T14:00Z|pre|Partenio|4055|0|11137|0|
401899456|ita.2|2027-01-16T14:00Z|pre|Dei Marmi|3988|0|3952|0|
401878890|bel.1|2027-01-16T15:00Z|pre|Soeverein Stadion|22269|0|441|0|
401899455|ita.2|2027-01-16T16:15Z|pre|Stadio Nicola Ceravolo|3257|0|3337|0|
401874796|ita.1|2027-01-16T17:00Z|pre|Olimpico|112|0|107|0|
401878894|bel.1|2027-01-16T17:15Z|pre|Stade Joseph Marien|5807|0|131235|0|
401899451|ita.2|2027-01-16T18:30Z|pre|Stadio Renzo Barbera|2923|0|3956|0|
401875092|ita.1|2027-01-16T19:45Z|pre|Stadio Diego Armando Maradona|114|0|109|0|
401878897|bel.1|2027-01-16T19:45Z|pre|Bosuilstadion|17544|0|7879|0|
401878893|bel.1|2027-01-16T19:45Z|pre|Het Kuipje|606|0|5786|0|
401875048|ita.1|2027-01-17T11:30Z|pre|Via Del Mare|113|0|118|0|
401878895|bel.1|2027-01-17T12:30Z|pre|Daio Wasabi Stayen Stadium|936|0|559|0|
401874818|ita.1|2027-01-17T14:00Z|pre|Mapei Stadium|3997|0|4007|0|
401899452|ita.2|2027-01-17T14:00Z|pre|Stadio Marcantonio Bentegodi|119|0|3975|0|
401878892|bel.1|2027-01-17T15:00Z|pre|Jan Breydel Stadium|3610|0|938|0|
401899454|ita.2|2027-01-17T16:15Z|pre|Stadio Giovanni Zini|4050|0|120|0|
401875010|ita.1|2027-01-17T17:00Z|pre|San Siro|103|0|239|0|
401878891|bel.1|2027-01-17T17:30Z|pre|Stade du Pays de Charleroi|3616|0|3611|0|
401878889|bel.1|2027-01-17T18:15Z|pre|Elindus Arena|4691|0|5579|0|
401875059|ita.1|2027-01-17T19:45Z|pre|Allianz Stadium|111|0|3263|0|
401875132|ita.1|2027-01-18T19:45Z|pre|Stadio Pier Luigi Penzo|17530|0|4057|0|
401915360|uefa.champions|2027-01-19T20:00Z|pre|San Siro|110|0|364|0|||Liverpool
401915362|uefa.champions|2027-01-19T20:00Z|pre|OPAP Arena|887|0|104|0||AEK Athens|
401915359|uefa.champions|2027-01-19T20:00Z|pre|MHPArena|134|0|570|0||Stuttgart|
401915358|uefa.champions|2027-01-20T17:45Z|pre|Baku Olympic Stadium|21922|0|114|0||Sabah|
401915273|uefa.champions|2027-01-20T20:00Z|pre|Giuseppe Sinigaglia|2572|0|160|0|||PSG
401915484|uefa.europa|2027-01-21T17:45Z|pre|Groupama Arena|622|0|111|0|
401915509|uefa.europa|2027-01-21T17:45Z|pre|Vodafone Park|1895|0|5807|0||Besiktas|
401915473|uefa.europa|2027-01-21T20:00Z|pre|Vasil Levski National Stadium|490|0|103|0|
401915432|uefa.europa|2027-01-21T20:00Z|pre|Lotto Park|441|0|366|0|
401899448|ita.2|2027-01-22T19:30Z|pre|Estadio Dino Manuzzi|3337|0|4059|0|
401875024|ita.1|2027-01-22T19:45Z|pre|Renato Dall'Ara|107|0|105|0|
401878885|bel.1|2027-01-22T19:45Z|pre|AFAS Stadion|7879|0|22269|0|
401875022|ita.1|2027-01-23T14:00Z|pre|Stadio Artemio Franchi|109|0|3997|0|
401874790|ita.1|2027-01-23T14:00Z|pre|Via Del Mare|113|0|239|0|
401899447|ita.2|2027-01-23T14:00Z|pre|Romeo Menti di Castellammare|3975|0|4050|0|
401899445|ita.2|2027-01-23T14:00Z|pre|Stadio Danilo Martelli|3991|0|4055|0|
401899444|ita.2|2027-01-23T14:00Z|pre|Alberto Braglia|2573|0|3988|0|
401899443|ita.2|2027-01-23T14:00Z|pre|Euganeo|3952|0|3257|0|
401899441|ita.2|2027-01-23T14:00Z|pre|Stadio Druso|11139|0|2923|0|
401878881|bel.1|2027-01-23T15:00Z|pre|King Power at Den Dreef Stadion|5579|0|936|0|
401899442|ita.2|2027-01-23T16:15Z|pre|Arena Garibaldi - Stadio Romeo Anconetani|3956|0|119|0|
401874856|ita.1|2027-01-23T17:00Z|pre|San Siro|110|0|17530|0|
401878888|bel.1|2027-01-23T17:15Z|pre|Stade du Pays de Charleroi|3616|0|17544|0|
401899440|ita.2|2027-01-23T18:30Z|pre|Comunale Aldo Gastaldi|11137|0|2734|0|
401874824|ita.1|2027-01-23T19:45Z|pre|Olimpico|104|0|118|0|
401878886|bel.1|2027-01-23T19:45Z|pre|Ghelamco Arena|3611|0|3610|0|
401875135|ita.1|2027-01-24T11:30Z|pre|Stadio Luigi Ferraris|3263|0|115|0|
401878880|bel.1|2027-01-24T12:30Z|pre|Stade Maurice Dufrasne|559|0|606|0|
401874804|ita.1|2027-01-24T14:00Z|pre|Giuseppe Sinigaglia|2572|0|114|0|
401899446|ita.2|2027-01-24T14:00Z|pre|Romeo Menti di Vicenza|120|0|3346|0|
401878884|bel.1|2027-01-24T15:00Z|pre|Stade Joseph Marien|5807|0|13450|0|
401899449|ita.2|2027-01-24T16:15Z|pre|Stadio Città di Arezzo|3345|0|2574|0|
401875061|ita.1|2027-01-24T17:00Z|pre|Stadio Benito Stirpe|4057|0|103|0|
401878882|bel.1|2027-01-24T17:30Z|pre|Guldensporenstadion|5786|0|441|0|
401878883|bel.1|2027-01-24T18:15Z|pre|Cegeka Arena|938|0|4691|0|
401875012|ita.1|2027-01-24T19:45Z|pre|Allianz Stadium|111|0|2925|0|
401874863|ita.1|2027-01-25T19:45Z|pre|U-Power Stadium|4007|0|112|0|
401912239|ita.coppa_italia|2027-01-26T20:00Z|pre|New Balance Arena|105|0|118|0|
401915264|uefa.champions|2027-01-27T20:00Z|pre|Spotify Camp Nou|83|0|2572|0||Barcelona|
401915269|uefa.champions|2027-01-27T20:00Z|pre|Národny Futbalovy Stadión|521|0|110|0||S Bratislava|
401915268|uefa.champions|2027-01-27T20:00Z|pre|Stadio Diego Armando Maradona|114|0|510|0|||Viking FK
401915354|uefa.champions|2027-01-27T20:00Z|pre|Olimpico|104|0|166|0|||Lille
401915266|uefa.champions|2027-01-27T20:00Z|pre|Jan Breydel Stadium|570|0|2980|0|||Bodo/Glimt
401915462|uefa.europa|2027-01-28T20:00Z|pre|Allianz Stadium|111|0|89|0|||Real Sociedad
401915456|uefa.europa|2027-01-28T20:00Z|pre|San Siro|103|0|20024|0|||Ararat-Armenia
401915429|uefa.europa|2027-01-28T20:00Z|pre|Stade Vélodrome|176|0|441|0||Marseille|
401915430|uefa.europa|2027-01-28T20:00Z|pre|King Power at Den Dreef Stadion|5807|0|256|0|||Celtic
401899432|ita.2|2027-01-29T19:30Z|pre|Stadio Marcantonio Bentegodi|119|0|2573|0|
401878879|bel.1|2027-01-29T19:45Z|pre|Jan Breydel Stadium|3610|0|559|0|
401899439|ita.2|2027-01-30T14:00Z|pre|Stadio Cino e Lillo Del Duca|3346|0|3952|0|
401899433|ita.2|2027-01-30T14:00Z|pre|Stadio Carlo Castellani - Computer Gross Arena|2574|0|3991|0|
401899438|ita.2|2027-01-30T14:00Z|pre|Partenio|4055|0|3337|0|
401899436|ita.2|2027-01-30T14:00Z|pre|Dei Marmi|3988|0|120|0|
401899430|ita.2|2027-01-30T14:00Z|pre|Comunale Aldo Gastaldi|11137|0|11139|0|
401878877|bel.1|2027-01-30T15:00Z|pre|Easi Arena|131235|0|3616|0|
401899434|ita.2|2027-01-30T16:15Z|pre|Stadio Giovanni Zini|4050|0|3956|0|
401878878|bel.1|2027-01-30T17:15Z|pre|Soeverein Stadion|22269|0|5579|0|
401899431|ita.2|2027-01-30T18:30Z|pre|Stadio Renzo Barbera|2923|0|3345|0|
401878876|bel.1|2027-01-30T19:45Z|pre|Freethielstadion|13450|0|5786|0|
401878875|bel.1|2027-01-30T19:45Z|pre|Het Kuipje|606|0|938|0|
401878873|bel.1|2027-01-31T12:30Z|pre|Bosuilstadion|17544|0|570|0|
401899437|ita.2|2027-01-31T14:00Z|pre|Stadio Ciro Vigorito|4059|0|2734|0|
401878871|bel.1|2027-01-31T15:00Z|pre|Elindus Arena|4691|0|5807|0|
401899435|ita.2|2027-01-31T16:15Z|pre|Stadio Nicola Ceravolo|3257|0|3975|0|
401878874|bel.1|2027-01-31T17:30Z|pre|Lotto Park|441|0|3611|0|
401878872|bel.1|2027-01-31T18:15Z|pre|Daio Wasabi Stayen Stadium|936|0|7879|0|
401875121|ita.1|2027-01-31T20:00Z|pre|Unipol Domus|2925|0|115|0|H
401874867|ita.1|2027-01-31T20:00Z|pre|Stadio Olimpico Grande Torino|239|0|4057|0|H
401874806|ita.1|2027-01-31T20:00Z|pre|Mapei Stadium|3997|0|2572|0|H
401875074|ita.1|2027-01-31T20:00Z|pre|Stadio Diego Armando Maradona|114|0|110|0|H
401875058|ita.1|2027-01-31T20:00Z|pre|Stadio Luigi Ferraris|3263|0|113|0|H
401875078|ita.1|2027-01-31T20:00Z|pre|San Siro|103|0|111|0|H
401875109|ita.1|2027-01-31T20:00Z|pre|New Balance Arena|105|0|109|0|H
401874809|ita.1|2027-01-31T20:00Z|pre|Olimpico|112|0|17530|0|H
401875102|ita.1|2027-01-31T20:00Z|pre|Stadio Friuli|118|0|107|0|H
401875043|ita.1|2027-01-31T20:00Z|pre|U-Power Stadium|4007|0|104|0|H
401912498|ita.coppa_italia|2027-02-03T20:00Z|pre||110|0|107|0|H
401912259|ita.coppa_italia|2027-02-03T20:00Z|pre||131556|0|111|0|H|TBD Home|
401912254|ita.coppa_italia|2027-02-03T20:00Z|pre||131556|0|109|0|H|TBD Home|
401912499|ita.coppa_italia|2027-02-03T20:00Z|pre||131556|0|4050|0|H|TBD Home|
401878865|bel.1|2027-02-05T19:45Z|pre|Jan Breydel Stadium|570|0|559|0|
401878869|bel.1|2027-02-06T15:00Z|pre|Stade du Pays de Charleroi|3616|0|606|0|
401878863|bel.1|2027-02-06T17:15Z|pre|Guldensporenstadion|5786|0|131235|0|
401878868|bel.1|2027-02-06T19:45Z|pre|AFAS Stadion|7879|0|3610|0|
401878870|bel.1|2027-02-06T19:45Z|pre|Ghelamco Arena|3611|0|13450|0|
401899422|ita.2|2027-02-06T20:00Z|pre|Euganeo|3952|0|3345|0|H
401899429|ita.2|2027-02-06T20:00Z|pre|Stadio Luigi Ferraris|2734|0|3346|0|H
401899428|ita.2|2027-02-06T20:00Z|pre|Stadio Ciro Vigorito|4059|0|4050|0|H
401899421|ita.2|2027-02-06T20:00Z|pre|Arena Garibaldi - Stadio Romeo Anconetani|3956|0|2574|0|H
401899427|ita.2|2027-02-06T20:00Z|pre|Estadio Dino Manuzzi|3337|0|119|0|H
401899420|ita.2|2027-02-06T20:00Z|pre|Stadio Druso|11139|0|4055|0|H
401899426|ita.2|2027-02-06T20:00Z|pre|Romeo Menti di Castellammare|3975|0|3988|0|H
401899424|ita.2|2027-02-06T20:00Z|pre|Stadio Danilo Martelli|3991|0|3257|0|H
401899423|ita.2|2027-02-06T20:00Z|pre|Alberto Braglia|2573|0|11137|0|H
401899425|ita.2|2027-02-06T20:00Z|pre|Romeo Menti di Vicenza|120|0|2923|0|H
401878864|bel.1|2027-02-07T12:30Z|pre|Cegeka Arena|938|0|17544|0|
401878862|bel.1|2027-02-07T15:00Z|pre|Stade Joseph Marien|5807|0|936|0|
401878867|bel.1|2027-02-07T17:30Z|pre|King Power at Den Dreef Stadion|5579|0|441|0|
401878866|bel.1|2027-02-07T18:15Z|pre|Elindus Arena|4691|0|22269|0|
401874812|ita.1|2027-02-07T20:00Z|pre|San Siro|110|0|2925|0|H
401875091|ita.1|2027-02-07T20:00Z|pre|Ennio Tardini|115|0|4057|0|H
401875037|ita.1|2027-02-07T20:00Z|pre|Giuseppe Sinigaglia|2572|0|4007|0|H
401874876|ita.1|2027-02-07T20:00Z|pre|Stadio Pier Luigi Penzo|17530|0|3263|0|H
401875069|ita.1|2027-02-07T20:00Z|pre|Allianz Stadium|111|0|3997|0|H
401875136|ita.1|2027-02-07T20:00Z|pre|Stadio Artemio Franchi|109|0|118|0|H
401875054|ita.1|2027-02-07T20:00Z|pre|New Balance Arena|105|0|112|0|H
401874871|ita.1|2027-02-07T20:00Z|pre|Renato Dall'Ara|107|0|103|0|H
401875140|ita.1|2027-02-07T20:00Z|pre|Via Del Mare|113|0|114|0|H
401875025|ita.1|2027-02-07T20:00Z|pre|Olimpico|104|0|239|0|H
401878887|bel.1|2027-02-09T19:30Z|pre|Jan Breydel Stadium|570|0|131235|0|
401878858|bel.1|2027-02-12T19:45Z|pre|Stade Maurice Dufrasne|559|0|4691|0|
401878857|bel.1|2027-02-13T15:00Z|pre|Het Kuipje|606|0|570|0|
401878860|bel.1|2027-02-13T17:15Z|pre|Jan Breydel Stadium|3610|0|3616|0|
401878853|bel.1|2027-02-13T19:45Z|pre|Daio Wasabi Stayen Stadium|936|0|3611|0|
401878861|bel.1|2027-02-13T19:45Z|pre|Easi Arena|131235|0|5579|0|
401899410|ita.2|2027-02-13T20:00Z|pre|Stadio Città di Arezzo|3345|0|2734|0|H
401899419|ita.2|2027-02-13T20:00Z|pre|Partenio|4055|0|3346|0|H
401899417|ita.2|2027-02-13T20:00Z|pre|Stadio Giovanni Zini|4050|0|3337|0|H
401899416|ita.2|2027-02-13T20:00Z|pre|Stadio Carlo Castellani - Computer Gross Arena|2574|0|4059|0|H
401899418|ita.2|2027-02-13T20:00Z|pre|Stadio Nicola Ceravolo|3257|0|119|0|H
401899412|ita.2|2027-02-13T20:00Z|pre|Arena Garibaldi - Stadio Romeo Anconetani|3956|0|3975|0|H
401899413|ita.2|2027-02-13T20:00Z|pre|Stadio Renzo Barbera|2923|0|3991|0|H
401899411|ita.2|2027-02-13T20:00Z|pre|Comunale Aldo Gastaldi|11137|0|3988|0|H
401899414|ita.2|2027-02-13T20:00Z|pre|Alberto Braglia|2573|0|11139|0|H
401899415|ita.2|2027-02-13T20:00Z|pre|Romeo Menti di Vicenza|120|0|3952|0|H
401878859|bel.1|2027-02-14T12:30Z|pre|Soeverein Stadion|22269|0|5807|0|
401878854|bel.1|2027-02-14T15:00Z|pre|Freethielstadion|13450|0|938|0|
401878856|bel.1|2027-02-14T17:30Z|pre|Lotto Park|441|0|7879|0|
401878855|bel.1|2027-02-14T18:15Z|pre|Bosuilstadion|17544|0|5786|0|
401875073|ita.1|2027-02-14T20:00Z|pre|Unipol Domus|2925|0|112|0|H
401874985|ita.1|2027-02-14T20:00Z|pre|Stadio Benito Stirpe|4057|0|109|0|H
401875116|ita.1|2027-02-14T20:00Z|pre|Renato Dall'Ara|107|0|2572|0|H
401875105|ita.1|2027-02-14T20:00Z|pre|San Siro|110|0|103|0|H
401875125|ita.1|2027-02-14T20:00Z|pre|Stadio Luigi Ferraris|3263|0|105|0|H
401874829|ita.1|2027-02-14T20:00Z|pre|Stadio Diego Armando Maradona|114|0|111|0|H
401875027|ita.1|2027-02-14T20:00Z|pre|Stadio Olimpico Grande Torino|239|0|3997|0|H
401874833|ita.1|2027-02-14T20:00Z|pre|Stadio Friuli|118|0|17530|0|H
401874998|ita.1|2027-02-14T20:00Z|pre|Olimpico|104|0|115|0|H
401875041|ita.1|2027-02-14T20:00Z|pre|U-Power Stadium|4007|0|113|0|H
401878846|bel.1|2027-02-19T19:45Z|pre|King Power at Den Dreef Stadion|5579|0|17544|0|
401878849|bel.1|2027-02-20T15:00Z|pre|AFAS Stadion|7879|0|13450|0|
401878851|bel.1|2027-02-20T17:15Z|pre|Jan Breydel Stadium|570|0|22269|0|
401878852|bel.1|2027-02-20T19:45Z|pre|Stade du Pays de Charleroi|3616|0|559|0|
401878850|bel.1|2027-02-20T19:45Z|pre|Guldensporenstadion|5786|0|938|0|
401899400|ita.2|2027-02-20T20:00Z|pre|Stadio Druso|11139|0|3345|0|H
401899409|ita.2|2027-02-20T20:00Z|pre|Stadio Cino e Lillo Del Duca|3346|0|3956|0|H
401899405|ita.2|2027-02-20T20:00Z|pre|Stadio Giovanni Zini|4050|0|2923|0|H
401899403|ita.2|2027-02-20T20:00Z|pre|Romeo Menti di Castellammare|3975|0|2574|0|H
401899404|ita.2|2027-02-20T20:00Z|pre|Stadio Marcantonio Bentegodi|119|0|11137|0|H
401899401|ita.2|2027-02-20T20:00Z|pre|Stadio Luigi Ferraris|2734|0|4055|0|H
401899408|ita.2|2027-02-20T20:00Z|pre|Stadio Ciro Vigorito|4059|0|3991|0|H
401899407|ita.2|2027-02-20T20:00Z|pre|Dei Marmi|3988|0|3257|0|H
401899406|ita.2|2027-02-20T20:00Z|pre|Estadio Dino Manuzzi|3337|0|120|0|H
401899402|ita.2|2027-02-20T20:00Z|pre|Euganeo|3952|0|2573|0|H
401878848|bel.1|2027-02-21T12:30Z|pre|Stade Joseph Marien|5807|0|606|0|
401878847|bel.1|2027-02-21T15:00Z|pre|Ghelamco Arena|3611|0|131235|0|
401878844|bel.1|2027-02-21T17:30Z|pre|Elindus Arena|4691|0|441|0|
401878845|bel.1|2027-02-21T18:15Z|pre|Daio Wasabi Stayen Stadium|936|0|3610|0|
401874797|ita.1|2027-02-21T20:00Z|pre|Stadio Pier Luigi Penzo|17530|0|2925|0|H
401875137|ita.1|2027-02-21T20:00Z|pre|Via Del Mare|113|0|4057|0|H
401875143|ita.1|2027-02-21T20:00Z|pre|Giuseppe Sinigaglia|2572|0|239|0|H
401874802|ita.1|2027-02-21T20:00Z|pre|Stadio Artemio Franchi|109|0|110|0|H
401875066|ita.1|2027-02-21T20:00Z|pre|San Siro|103|0|3263|0|H
401874816|ita.1|2027-02-21T20:00Z|pre|Allianz Stadium|111|0|107|0|H
401874841|ita.1|2027-02-21T20:00Z|pre|Olimpico|112|0|114|0|H
401874819|ita.1|2027-02-21T20:00Z|pre|New Balance Arena|105|0|4007|0|H
401875146|ita.1|2027-02-21T20:00Z|pre|Mapei Stadium|3997|0|104|0|H
401875050|ita.1|2027-02-21T20:00Z|pre|Stadio Friuli|118|0|115|0|H
401878843|bel.1|2027-02-26T19:45Z|pre|Freethielstadion|13450|0|3616|0|
401878840|bel.1|2027-02-27T15:00Z|pre|Soeverein Stadion|22269|0|5786|0|
401878841|bel.1|2027-02-27T17:15Z|pre|Jan Breydel Stadium|3610|0|5579|0|
401878842|bel.1|2027-02-27T19:45Z|pre|Bosuilstadion|17544|0|4691|0|
401878839|bel.1|2027-02-27T19:45Z|pre|Het Kuipje|606|0|7879|0|
401899399|ita.2|2027-02-27T20:00Z|pre|Stadio Città di Arezzo|3345|0|3988|0|H
401899397|ita.2|2027-02-27T20:00Z|pre|Stadio Carlo Castellani - Computer Gross Arena|2574|0|3346|0|H
401899390|ita.2|2027-02-27T20:00Z|pre|Comunale Aldo Gastaldi|11137|0|4050|0|H
401899393|ita.2|2027-02-27T20:00Z|pre|Stadio Renzo Barbera|2923|0|119|0|H
401899395|ita.2|2027-02-27T20:00Z|pre|Romeo Menti di Vicenza|120|0|4055|0|H
401899396|ita.2|2027-02-27T20:00Z|pre|Romeo Menti di Castellammare|3975|0|2573|0|H
401899394|ita.2|2027-02-27T20:00Z|pre|Stadio Danilo Martelli|3991|0|3337|0|H
401899398|ita.2|2027-02-27T20:00Z|pre|Stadio Nicola Ceravolo|3257|0|11139|0|H
401899392|ita.2|2027-02-27T20:00Z|pre|Arena Garibaldi - Stadio Romeo Anconetani|3956|0|4059|0|H
401899391|ita.2|2027-02-27T20:00Z|pre|Stadio Luigi Ferraris|2734|0|3952|0|H
401878837|bel.1|2027-02-28T12:30Z|pre|Cegeka Arena|938|0|5807|0|
401878835|bel.1|2027-02-28T15:00Z|pre|Stade Maurice Dufrasne|559|0|3611|0|
401878838|bel.1|2027-02-28T17:30Z|pre|Lotto Park|441|0|570|0|
401878836|bel.1|2027-02-28T18:15Z|pre|Easi Arena|131235|0|936|0|
401875013|ita.1|2027-02-28T20:00Z|pre|Unipol Domus|2925|0|118|0|H
401875040|ita.1|2027-02-28T20:00Z|pre|Stadio Benito Stirpe|4057|0|114|0|H
401875077|ita.1|2027-02-28T20:00Z|pre|Giuseppe Sinigaglia|2572|0|103|0|H
401874839|ita.1|2027-02-28T20:00Z|pre|San Siro|110|0|105|0|H
401874827|ita.1|2027-02-28T20:00Z|pre|Stadio Luigi Ferraris|3263|0|112|0|H
401875088|ita.1|2027-02-28T20:00Z|pre|U-Power Stadium|4007|0|111|0|H
401874844|ita.1|2027-02-28T20:00Z|pre|Stadio Olimpico Grande Torino|239|0|109|0|H
401875090|ita.1|2027-02-28T20:00Z|pre|Renato Dall'Ara|107|0|113|0|H
401874852|ita.1|2027-02-28T20:00Z|pre|Ennio Tardini|115|0|3997|0|H
401874823|ita.1|2027-02-28T20:00Z|pre|Olimpico|104|0|17530|0|H
`;
