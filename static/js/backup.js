   
    // sometimes, we need to replace Com. festum with Com. de seq.
    next_com_title = "Com. " + winner_next['header'];
    next_et_title = "&  " + winner_next['header']; // the Com. doesn't need to be as first
    if ( vesperae.match(next_com_title) ) vesperae = vesperae.replace(next_com_title, "Com. de seq.")
    if ( vesperae.match(next_et_title) ) vesperae = vesperae.replace(next_et_title, "& de seq.")

    // the same goes for "de præcedenti"
    praec_com_title = "Com. " + winner['header'];
    praec_et_title = "&  " + winner['header']; // the Com. doesn't need to be as first
    if ( vesperae.match(praec_com_title) ) vesperae = vesperae.replace(praec_com_title, "Com. de præc.")
    if ( vesperae.match(praec_et_title) ) vesperae = vesperae.replace(praec_et_title, "& de præc.")

  //////////////////////////////


    ///////// Missa Votiva de Beata \\\\\\\\\\
    /// Replacements done for "missa":
    if (false && (winner == days_sancto['votiva_bmv'] 
    ||  winner == days_sancto['votiva_bmv_prima_sabb'])) {
      if (ref_tempo.match(/pe_|sept_|tp_|pa_/)) missa = missa.replace("Glo.", "Glo. - 2a de Sp. Sancto. 3a Ecclésiae vel pro Papa.");
    if (ref_tempo.match("adv_")) missa = missa.replace("Glo.", "<blue><i>Rorate</i></blue> - Glo. - 2a de Dominica. 3a de Sp. Sancto.");
      if (commemoratio) {
        comm_missa = commemoratio['missa'];
        comm_missa = comm_missa.replace(/A cunctis\.?|de S\. Maria\.?|(?:de )?(?:B\. ?M\. ?V\. ?)? Conc[eé]de nos\.?/i, "de Sp. Sancto.") }
      }

  //////////////////////////////

    ///// Workaround for First Vespers S. Familiae //////
    if ( ref_tempo.match("christmas") && i == (duration-2) ) 
      {  if ( winner['force'] > 100 ) 
          vesperae = winner['vesperae'] + " – " + 'Com. de seq. <i>Verbum caro.</i>';
          else vesperae = 'Sanctæ Familiæ: Jesu, Mariæ et Joseph <font color="red">(supple. bre. Cist. 1965)</font>'; }


  //////////////////////////////

        if (false && matchCount(vesperae,/F[íi]li(æ|ae) Jer[úu]salem/g) == 2 ) { t = 0;
        vesperae = vesperae.replace(/F[íi]li(æ|ae) Jer[úu]salem/g, match => ++t == 2 ? "Lux perpétua" : match); }
      if (false &&  matchCount(laudes,/Lux perp[ée]tua/g) == 2 ) { t = 0;
        laudes = laudes.replace(/Lux perp[ée]tua/g, match => ++t == 2 ? "Fíliæ Jerúsalem" : match); }

      if (false && matchCount(vesperae,/Sac[ée]rdos et P[óo]ntifex/) == 1 ) { t = 0;
        vesperae = vesperae.replace(/Sac[ée]rdos et P[óo]ntifex/g, match => ++t == 2 ? "Euge serve bone" : match); }
      if (false && matchCount(laudes,/Euge,? serve bone|Euge,? serve|Euge/) == 1 ) { t = 0;
        laudes = laudes.replace(/Euge,? serve bone|Euge,? serve|Euge/g, match => ++t == 2 ? "Sacérdos et Póntifex" : match); }

//////////////////////////////

    // Deleting moved feasts on the original day
    if (moved.includes(ref_sancto))
    {
      before = before + '<div><font color=blue>Removing ' + ref_sancto + '.</font></div>'
      if (winner == days_sancto[ref_sancto])
      {
        winner = feria;
      }
      commemoratio = "";
    }

//////////////////////////////

    // For (translated) Anniversary (1.6.1259), that happens to fall into the Octave of Corporis Christi or Ascens., the Octave Comm. from unused temporale must be filled in

    if (false && winner == days_sancto['anniversarium_dedicationis'] && ref_tempo.match(/pa_1_[56]|pa_2_[01234]/i) && commemoratio == days_sancto[ref_sancto])
    {
      if (!laudes.match("Com."))  
        laudes += " - Com. Oct. Corp. Chr. <i>Ego sum panis.</i>";
      else laudes = laudes.replace("Com.", "Com. Oct. Corp. Chr. <i>Ego sum panis.</i> &");
      if (!vesperae.match("Com.")) 
        vesperae += " - Com. Oct. Corp. Chr. <i>O Sacraméntum.</i>"; 
      else if (vesperae.match("Cognovérunt omnes."))
        vesperae = vesperae.replace("Cognovérunt omnes.</i>", "Cognovérunt omnes.</i> & Oct. Corp. Chr. <ib>Magníficat.</i>"); 
      else vesperae = vesperae.replace("Com.", "Com. Oct. Corp. Chr. <ib>O Sacraméntum.</ib> &");
      if (missa) {
          missa = missa.replace(/3a.*? -/,"");
          missa = missa.replace("2a", "3a");
          missa = missa.replace(/Glo\.? [-–]/, "Glo - 2a de Oct. Corp. Christi.");
          missa = missa.replace(/(?:-)? Cre/, "- Cre");
          }
    }

    if (false && winner == days_sancto['anniversarium_dedicationis'] && ref_tempo.match(/tp_6_[56]|tp_7_[01234]/i) && commemoratio == days_sancto[ref_sancto])
    {
      // Test on 1.6.2028
      if (!laudes.match("Com."))  
        laudes += " - Com. Oct. Ascensionis <i>Ascéndo.</i>";
      else laudes = laudes.replace("Com.", "Com. Oct. Ascensionis <i>Ascéndo.</i> &");
      if (!vesperae.match("Com.")) 
        vesperae += " - Com. Oct. Ascensionis <i>O Rex glóriae.</i>"; 
      else if (vesperae.match("Sabb. ante Dom. infra oct. Ascensionis."))
        vesperae = vesperae.replace("Sabb. ante Dom. infra oct. Ascensionis.", "Sabb. ante Dom. infra oct. Ascensionis <i>Cum vénerit.</i> & Oct. Corp. Chr. <i>Pater, manifestávi.</i>"); 
      else vesperae = vesperae.replace("Com.", "Com. Oct. Ascensionis <i>O Rex glóriæ.</i> &");
      if (missa) {
          missa = missa.replace(/3a.*? -/,"");
          missa = missa.replace("2a", "3a");
          missa = missa.replace(/Glo\.? [-–]/, "Glo. - 2a de Oct. Ascensionis.");
          missa = missa.replace(/(?:-)? Cre/, "- Cre");
          }
    }

/////////////////////////////////////////////////////////////////
///// Original Commemoration routine:
/////////////////////////////////////////////////////////////////


    if (commemoratio) {
      //comm_laudes = commemoratio['laudes']; 
      comm_laudes_post = commemoratio['laudes_post'];
      //comm_vesperae = commemoratio['vesperae'];
      comm_laudes = "" ;
      comm_vesperae = "";
    }

    if (false && commemoratio_next) {
      comm_vesperae_j = commemoratio_next['vesperae_j']; 
      comm_martyrologium = commemoratio_next['martyrologium']; }

    if (translated_vesperae_j && winner_next['martyrologium_transfer'])
      martyrologium = winner_next['martyrologium_transfer'];

    if (martyrologium || comm_martyrologium) { 
      if (martyrologium && !comm_martyrologium) laudes_post += martyrologium; 
      if (!martyrologium && comm_martyrologium) laudes_post += comm_martyrologium;
      if (martyrologium && comm_martyrologium) {
        comm_martyrologium = comm_martyrologium.replace("1o", "2o");
        comm_martyrologium = comm_martyrologium.replace(/in Capit\.:/, "");
        laudes_post += martyrologium + comm_martyrologium;  }
      martyrologium = ""; }

    if (!translated_vesperae_j) vesperae_j = vesperae_j.replace(" (translatum)", "");

    if ((winner == days_sancto[ref_sancto] && winner['force'] < 40 && !vesperae) 
        || winner == days_sancto['votiva_bernardi']
        || winner == days_sancto['votiva_sacramentum']) // && feria['vesperae']
        vesperae = translate_feria(ref_tempo, 1); // feria['vesperae'];

    ////// Color of Commemoratio et M. \\\\\\
    if (winner['force'] == 10 && commemoratio && commemoratio['rank'] == "Commemoratio et M.")
      color = commemoratio['color'];

    ///////////////////////////////////////////////////////////
   ///////////  First Vespers to standard feasts  ////////////
  ///////////////////////////////////////////////////////////

    if ( vesperae_j ) {
      if ( winner['force'] > winner_next['force'] && !winner['header'].match(/Quatt?uor Temp/i)) {
        // today wins
        if (winner_next['vesperae_j_commemoratio']) 
          {
            vesperae_j = winner_next['vesperae_j_commemoratio'];

            // Adding Comm.
            comm_vesperae_full.push({
              force: winner_next['force'], 
              comm: winner_next['vesperae_j_commemoratio'].replace(/^Com\. /, "")});
          }

        // Sabbato de Beata is commemorated only if the current higher feast is NOT also de Beata
        if (winner['header'].match(/B\. ?M\. ?V\. ?/) 
          && (winner_next == days_sancto['votiva_bmv'] 
          || winner_next == days_sancto['votiva_bmv_prima_sabb']))
          comm_vesperae_full.pop();

        commemoratio_vesperae = vesperae_j;
        today_wins = true; 
        }
      else if ( winner['force'] == winner_next['force'] && winner['force'] > 35 ) {
        // a capitulo de sequenti, ut in 25. & 26.6. et 28. & 29.8.
        vesperae_j = "";
        commemoratio_vesperae = winner_next['vesperae_j'];
        today_wins = true; 

        // Adding Comm.
        if (winner_next['vesperae_j_commemoratio']) 
            comm_vesperae_full.push({
              force: winner_next['force'], 
              comm: winner_next['vesperae_j_commemoratio'].replace(/^Com\. /, "")});
        }
      else { 
        // tomorrow wins
        if (winner['vesperae_commemoratio']) vesperae = winner['vesperae_commemoratio'];
        else vesperae = "";
        commemoratio_vesperae = vesperae;
        vesperae = vesperae_j; 
        today_wins = false;

        // Adding Comm.
        if (winner['vesperae_commemoratio'])
          comm_vesperae_full.push({
            force: winner['force'], 
            comm: winner['vesperae_commemoratio'].replace(/^Com\. /, "")});
        }
      }

//// .....

    ////////////////////////////////////////////////
    /////////  The COMMEMORATIONS Section  /////////
    ////////////////////////////////////////////////

    //winner['body'] = "";
    comm_head = "";
    comm_sabbato = "";
    com_force = 0;

    if (winner_next) {
        titulum_next = winner_next['header'].replace(/[,+].*/, "");
        }

    ////////////////////////////////////////
    /////  Commemoratio First Vespers  /////
    ////////////////////////////////////////

    if (false && comm_vesperae_j) 
            { 
              vesperae = vesperae.replace(/ - sine Com\.|sine Com\./, "");
              if (vesperae) dash = " - "; else dash = "";
              if (commemoratio_next['vesperae_j_commemoratio']) comm_vesperae_j = commemoratio_next['vesperae_j_commemoratio'];
              comm_vesperae_j = comm_vesperae_j.replaceAll("Com. ", "")
              if (vesperae.match("Com.")) {
                if (commemoratio_next['force'] > winner['force'] || ref_sancto.match(/06_29/)) vesperae = vesperae.replace("Com. ", "Com. " + comm_vesperae_j + " & ");
                else vesperae += " & " + comm_vesperae_j;
                }
              else vesperae += dash + "Com. " + comm_vesperae_j;
            }

    if (commemoratio)
      { 
        titulum = commemoratio['header'].split("+", 1);
        titulum_missa = shorten_header(commemoratio['header']);

        if (false)
          {
            titulum = commemoratio['header'].split("+", 1);
            titulum_missa = commemoratio['header'].split(",", 1);
            titulum_missa += "";
            if ( commemoratio['header'].match(/\+/) ) titulum_missa = commemoratio['header'].split("+", 1) + "";
            if ( commemoratio['header'].match(/De ea/i) ) { 
              titulum_missa = translate_feria(ref_tempo); 
              if (ref_tempo.match("adv_")) titulum_missa = "Dom. " + roman_lc[ref_tempo.substring(4,5)] + " Adv."; }
              if ( commemoratio['header'].match(/ Oct\.|Octav|De ea/i) && !commemoratio['header'].match(/post/i)) { titulum = ""; titulum_missa += ""; 
            titulum_missa = titulum_missa.replace(/.*Oct/i, "Oct"); 
            titulum_missa = titulum_missa.replace(/Octavam/i, "de Octava");}

            titulum_missa = titulum_missa.replace(/Dominica/i, "Dom."); 
            titulum_missa = titulum_missa.replace(/Pentecoste./i, "Pent"); 
          }

        if (false && titulum_missa.match("Dom.")) 
        {
          //number = titulum_missa.match(/Dom\. .*? post/) + "";
          number = titulum_missa.match(/(?<=Dom\.\s).*(?=\spost)/) + "";
          number = roman_upper_to_lower(number);
          number = number.replace("Ultjma", "Ultima")
          titulum_missa = titulum_missa.replace(/Dom\. .*? post/, "Dom. " + number + " post");
        }

      // merging various commentaries, in case of both winner and commemoratio have one
      if (commemoratio['before']) 
        { if (winner['before'])
            { br = '<br>';
              if (winner['before'].match('</div>')) br = "";
              before = winner['before'] + br + commemoratio['before'];}
          else { before = commemoratio['before'];}  }

      if (commemoratio['after']) 
        { if (winner['after'])
            after = after + winner['after'] + " - " + commemoratio['after'];
          else { after = commemoratio['after'];}    }

      if (comm_laudes_post) // before: if (commemoratio['laudes_post'])
        { if (winner['laudes_post']) laudes_post = winner['laudes_post'] + " – " + commemoratio['laudes_post'];
          else laudes_post = commemoratio['laudes_post']; }

      if (commemoratio['missa_post']) 
        { if (winner['missa_post']) missa_post = winner['missa_post'] + " – " + commemoratio['missa_post'];
          else missa_post = commemoratio['missa_post']; }

      if (commemoratio['vesperae_post']) 
        { if (winner['vesperae_post']) vesperae_post = winner['vesperae_post'] + " – " + commemoratio['vesperae_post'];
          else vesperae_post = commemoratio['vesperae_post']; }
      //\\ end of merged commentaries //\\

      /////////////////////////////////
      /////  Commemoratio Laudes  /////
      /////////////////////////////////

      if ((commemoratio['laudes'] || commemoratio['laudes_commemoratio'] || comm_laudes) && !no_comm_laudes)
        { 
          comm_laudes = comm_laudes.replace(/- sine Com\.|sine Com\./, "");
          laudes = laudes.replace(/- sine Com\.|sine Com\./, "");
          comm_laudes = comm_laudes.replace("Com\. ", "");
          comm = commemoratio['laudes_commemoratio'];
          comm = comm.replace("Com\. ", "");
          comm = ( comm == "C1") ? "Dum stetéritis. " : comm;
          comm = ( comm == "C1a") ? "Isti sunt duæ olívæ. " : comm;
          comm = ( comm == "C2") ? "Qui vult. " : comm;
          comm = ( comm == "C2a") ? "Qui odit. " : comm;
          comm = ( comm == "C3") ? "Fulgébunt justi. " : comm;
          comm = ( comm == "C4") ? "Euge, serve bone. " : comm;
          comm = ( comm == "C5") ? "Similábo eum. " : comm;
          comm = ( comm == "C6") ? "Símile est ... sagénæ. " : comm;
          comm = ( comm == "C7") ? "Símile est ... sagénæ. " : comm; // not an error
          comm = ( comm == "C8") ? "Zachæe. " : comm;

          // Glossary:
          // comm_laudes = commemoratio['laudes'];
          // comm = commemoratio['laudes_commemoratio'];
          // titulum = commemoratio['header']

          // Advent changes on certain dates, only if in Commemoratio
          if (winner == days_sancto[ref_sancto] && month_usual_number == 12 && day >= 17 && day <=23 ) {
            if (day == 21) comm = comm.replace(/Adv\. <i>.*<\/i>/, "Adv. <i>Nolíte timére.</i>")
            if (day == 23) comm = comm.replace(/Adv\. <i>.*<\/i>/, "Adv. <i>Ecce compléta sunt.</i>") }

          // In S. Familia, the Comm. of Oct. Epiph. is different...
          if (winner == days_tempo['pe_1_0']) {
              comm = comm.replace(/Oct\. Epiph\. Domini\. <i>Magi venérunt\.<\/i> <red>sine<\/red> <i>Alleluia\.<\/i>( \& )?/, "")
              comm_laudes = ""
            }

          et = " & ";
          dash = " – ";
          if ( !titulum ) et = "";
          if ( !comm_laudes ) et = "";
          if ( !laudes ) dash = "";

          if (laudes.match(/Feria/i) && ref_tempo.match(/lent_|ash_/))
             {
              laudes = laudes.replace(/Feria\.?/i, comm);
              comm = "";
             }
          else if (laudes.match(/^Com\. | - Com\./) && comm) 
            { // we need to sort the commemorations according to their force
             if (commemoratio['force'] >= 30 ) {
              if (!laudes.match(/Tu es pastor|Oct. Epiph.|Fer\./i)) laudes = laudes.replace("Com.", "Com. " + comm + " & ");
              else laudes += " & " + comm;}
              comm = "";}
          else {
          if ( commemoratio['laudes_commemoratio'].match(/^Com\. /) && comm )
            { 
              if (laudes.match(/^Com\. | - Com\./)) laudes = laudes + " & " + comm;
              else if (laudes) laudes += " - Com. " + comm;
              else laudes = "Com. " + comm;
            }
          else if ( commemoratio['laudes_commemoratio'].length > 3 && comm ) { 
              laudes = laudes + dash + "Com. " + titulum + et + comm;}
          else if ( commemoratio['laudes_commemoratio'] && commemoratio['laudes_commemoratio'].length <= 3 && comm ) {
            if ( !comm_laudes ) et = "";
            laudes = laudes + dash + "Com. " + titulum + " " + comm + et + comm_laudes; }
          else if ( laudes.match(/^Com\. | - Com\./) ) laudes = laudes + et + comm_laudes;
          else if ( commemoratio['laudes'].match("Com. ") ) laudes = laudes + dash + "Com. " + comm_laudes;
          else if (comm) laudes = laudes + dash + "Com. " + comm;
          }

          if (commemoratio_add) {
              if (commemoratio_add['laudes_commemoratio']) laudes += " & " + commemoratio_add['laudes_commemoratio'].replace(/Com\. /i,"");
              else if (commemoratio_add['laudes']) laudes += " & " + commemoratio_add['laudes'];
            }

          // In S. Familia, the Comm. of Oct. Epiph. is different...
          //if (winner == days_tempo['pe_1_0']) laudes = laudes.replace(/ ?\&? ?Oct\. Epiph\. Domini\. <i>Magi venérunt\.<\/i> <red>sine<\/red> <i>Alleluia\.<\/i> ?\&? ?/, "")

          //BACKUP else laudes = laudes + dash + "Com. " + titulum + " " + comm + et + comm_laudes;

          if ( winner['force'] > 49 ) { laudes.replace("& B.M.V.", "");}
          comm = null;
        }

      
      /////////////////////////////////
      /////  Commemoratio Missa   /////
      /////////////////////////////////
      
      if (commemoratio['missa'] && !ref_tempo.match(/tp_7_6/)) 
      // On Pent. Vigil, a 3-Lesson feast may fall, cannot however be commemorated in Mass.
        { 
          if (!comm_missa) comm_missa = commemoratio['missa'];
          
          // Replacing the word "Feria" in [missa] field to keep other commemorations, while only the Feria is commemorated (like at feasts of St. Peter and Paul in Lent)
          if (missa.match(/Feria/i) && !ref_tempo.match(/lent_|ash_/) )
              missa = missa.replace(/.a Feria\.? -/i, "-" );
          else if (missa_post.match(/Feria/i) && !ref_tempo.match(/lent_|ash_/) )
              missa_post = missa_post.replace(/.a Feria\.? -/i, "-" );
          //else if (missa.match(/Feria/i) && ref_tempo.match(/lent|adv/) && commemoratio == days_tempo[ref_tempo])
          else if (missa.match(/Feria/i) && ref_tempo.match(/lent_|ash_/))
              missa = missa.replace(/Feria/i, translate_feria(ref_tempo, 1));
          else if (missa_post.match(/Feria/i) && commemoratio == days_tempo[ref_tempo])
              missa_post = missa_post.replace(/Feria/i, translate_feria(ref_tempo, 1));

          else if (missa.match(/Dominica/i) && ref_tempo.match(/adv/i)) 
              missa = missa.replace(/Dominica/ig, "Dom. " + roman_lc[ref_tempo.substring(4,5)] + " Adv.");

          // Sorting out Commemoratio -vel-
          else if (missa.match(/Commemoratio -vel-/i) ) {
              secunda_comm = missa.match(/-vel-.*? -/i) + "";
              if (missa.match("3a non dicitur")) missa = missa.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " <u>3a non dicitur</u> - ");
              else if (missa.match(/3a Commemoratio -vel-/i) ) missa = missa.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " - "); 
              else missa = missa.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " 3a " + secunda_comm.replace(/-vel- /i, "")); }
          else if (missa_post.match(/Commemoratio -vel-/i) ) {
              secunda_comm = missa_post.match(/-vel-.*? -/i) + "";
              if (missa_post.match("3a non dicitur")) missa_post = missa_post.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " <u>3a non dicitur</u> - ");
              else if (missa_post.match(/3a Commemoratio -vel-/i) ) missa_post = missa_post.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " - ");
              else missa_post = missa_post.replace(/Commemoratio -vel-.*? -/i, titulum_missa + " 3a " + secunda_comm.replace(/-vel- /i, "")); }

          // Sorting out Commemoratio et M., so the Comm. work as supposed, while Missa is taken from the Comm.
          else if (commemoratio['rank'].match(/Commemoratio et M/i) && winner['force'] == 10) missa = commemoratio['missa'];
            
          else 
          {
          comm_missa = comm_missa.match(/2a.*? -/) + ""; // looks stupid, but converts the variable into a string that the replace function can take

          // if we commemorate something, apart from lent, we don't commemorate the Ferias
          if (!ref_tempo.match(/(lent|ash)/)) {
            if (comm_missa.match(/de feria/i)) comm_missa = comm_missa.replace(/a de feria\. 3/i,""); 
            if (comm_missa.match(/de feria/i)) comm_missa = comm_missa.replace(/.a de feria\./i,""); 
            if (comm_missa.match(/de (Off\.|Officio) diei/i)) comm_missa = comm_missa.replace(/a de (Off\.|Officio) diei\. 3/i,""); 
            if (comm_missa.match(/de (Off\.|Officio) diei/i)) comm_missa = comm_missa.replace(/.a de (Off\.|Officio) diei\./i,""); }

          // On Sunday, Com. de Feria needs to be deleted: "de Feria. 3a "
          if (weekday == 0 && comm_missa.match(/de feria/i)) comm_missa = comm_missa.replace(/a de feria\. 3/i,""); 

          // Needs to be tested. Originally the following line said:
          // if (!(commemoratio['force'] == 9 && commemoratio['missa'].match(/2a S\./)) (this condition was negated)
          if (!(commemoratio['force'] == 9 && commemoratio['missa'].match(/2a S\./)) && (winner != days_sancto['votiva_bmv'] || winner != days_sancto['votiva_bmv_prima_sabb'])) {
            comm_missa = comm_missa.replace(/3a.*/,""); 
            comm_missa = comm_missa.replace("2a", "3a"); 
            if (ref_tempo.match("adv_") && winner == days_sancto[ref_sancto]) de = "de "; else de = "";
            if (comm_missa.length > 5) comm_missa = "2a " + de + titulum_missa + ". " + comm_missa; else comm_missa = "2a " + titulum_missa + ". ";
            }

          if (commemoratio['force'] == 9 && commemoratio['missa'].match(/2a S\./) && (winner == days_sancto['votiva_bernardi'] || winner == days_sancto['xxx'])) {
            comm_missa = comm_missa.replace(/3a.*/,""); 
            comm_missa = comm_missa.replace("2a", "3a"); 
            if (ref_tempo.match("adv_") && winner == days_sancto[ref_sancto]) de = "de "; else de = "";
            if (comm_missa.length > 5) comm_missa = "2a " + de + titulum_missa + ". " + comm_missa; else comm_missa = "2a " + titulum_missa + ". ";
            }

          comm_missa = comm_missa.replace(/-.*/, ""); 

          // In MM. maj. and higher, we get rid of 3a de S. Maria (and later all variants)
          if (winner['force'] >= 80) {
              comm_missa = comm_missa.replace(/.a (?:de S\. Maria |B\. ?M\. ?V\. ? )?A cunctis\.? ?/, "")
              comm_missa = comm_missa.replace(/.a (?:de S\. Maria)? Conc[ée]de nos\.? ?/, "")
            }

          /////  Vigilia Assumptionis, 3a oratio in missa \\\\\
          if (winner == days_sancto['08_14v']) {
            comm_missa = comm_missa.replace(/A cunctis/i, "de Sp. Sancto") }

          ///// In Corpus Christi Octave, A cunctis. needs to be replaced with Concéde nos.
          if (ref_tempo.match(/pa_1_[56]|pa_2_[123]/) && comm_missa && comm_missa.match(/A cunctis/i))
              comm_missa = comm_missa.replace(/A cunctis/i, "Concéde nos")

          var comm_temp = "";
          if (true && (commemoratio['missa'].match(/4a /i) || (commemoratio['missa'].match(/3a S\./i) && commemoratio['force'] != 9) )) {
            comm_temp = commemoratio['missa'].match(/3a.*? -/) + "";
            comm_temp = comm_temp.replace(" -", ""); 
            comm_temp = comm_temp.replace("4a", "5a"); 
            comm_temp = comm_temp.replace("3a", "4a"); 
            comm_temp = comm_temp.replace("2a", "3a"); 
            }

          if (comm_temp) comm_missa += " " + comm_temp;

          // On Votiva S.P.N.Bernardi, and everywhere, where there is no comm. in winner['missa'], multiple comm. were rendered incorrectly...
          if (false && winner == days_sancto['votiva_bernardi']) {
            comm_missa = commemoratio['missa'].match(/2a.*? -/) + ""; 
            comm_missa = comm_missa.replace(" -", ""); }
          // probably not needed anymore
          
          win_missa = missa;
          if (win_missa.match("2a") && winner['force'] > 40 && win_missa.match(/2a S\. |2a Fer\. |2a (?:de )?Dom/i)) 
            { 
            win_missa_com = win_missa.match(/2a.*? -/) + "";
            win_missa_com = win_missa_com.replace(" -", "") + "";
            } else win_missa_com = "";
          if (win_missa_com) {
            comm_missa = comm_missa.replace(/3a.*/,""); 
            comm_missa = comm_missa.replace("2a", "3a"); 
            comm_missa = win_missa_com + " " + comm_missa; }

          win_missa = win_missa.replace(/2a.*? - /,"");
          win_missa_post = winner['missa_post'];
          win_missa_post = win_missa_post.replace(/2a.*? - /,""); // non-greedy modifier "?"

          // Sometimes, a lower feast is comm. on Sunday, and we need to add "3a de Beata"
          if (commemoratio['force'] >= 40 && winner['force'] < 70 && !winner['header'].match(/B\.M\.V\.|B\. M\. V\./) && !comm_missa.match("3a")) comm_missa += " 3a A cunctis. ";

          // We have to check, whether the missa field exists.
          // Sometimes, in order to add exceptions, only missa_post exists
          // with differences between missa privata and conventualis
          if (winner['missa']) {
            if (winner['missa'].match("Glo.</b>"))
              missa = win_missa.replace("Glo.</b>", "Glo.</b> – " + comm_missa);
            else if (winner['missa'].match("Glo."))
              missa = win_missa.replace("Glo.", "Glo. – " + comm_missa);
            //else missa = comm_missa + " - " + win_missa; }
            else missa = missa.replace(/2.*? - /, comm_missa + " - "); }
          else if (winner['missa_post']) {
            if (winner['missa_post'].match("Glo."))
              missa_post = win_missa_post.replace("Glo.", "Glo. – " + comm_missa);
            else missa_post = comm_missa + " - " + win_missa_post; }
          }

          if (commemoratio_add && commemoratio_add['header']) {
            titulum_add = commemoratio_add['header'].split(",", 1);
            titulum_add = " " + titulum_add;
            if (commemoratio_add['missa']) 
              {
                next_ora = "3a";
                //missa = missa.replace(/2a (.*?) -/i, "2a " + "$1" + next_ora + titulum_add + ". -");
                missa = missa.replace(/.a de S\. Maria(.*?)\./i, "");
                missa = missa.replace(/2a (.*?) -/i, "2a " + "$1" + next_ora + titulum_add + ". -");
              }
            }

          // If Sunday yields to another Feast with Comm., it needs to be added.
          if (weekday == 0 && (commemoratio == days_tempo[ref_tempo] 
              || winner == days_sancto['nomen_jesu'])) {
            if (!missa.match("Asperges")) missa = "Asperges - " + missa;
            missa = missa.replace(/Duo Acolythi\.?(?: -)?/, "");
            missa = missa.replace(/Cum incenso ad oblata\.?(?: - )?/i, "");
            if (!missa.match("Processio") && ref_tempo.match(/tp_|pa_/) && month_usual_number <= 9) //missa = 'Processio per Ecclesiam - ' + missa; // orig. Claustrum
               missa = missa.replace("Asperges", "Asperges - Processio per Claustrum")
            if (!missa.match("Sub tuum") && ref_tempo.match(/pe_|pa_/) && month_usual_number > 9) missa = missa.replace("Asperges", "Asperges - Sub tuum")
            if (!missa.match("Cre.")) missa = missa.replace(/Pr(ae|æ)f\./i, "Cre. - Præf.")
            if (!missa.match(/In fine Miss.*Evang/i)) missa += ' - <red>In fine Missæ Evangelium Dominicæ.</red>';
            if (winner['laudes'].match("Com.") && !winner['laudes'].match("sine Com."))
              { 
                tertia_oratio = winner['missa'].match(/2a.*? -/i);
                tertia_oratio += "";
                tertia_oratio = tertia_oratio.replace("2a", "3a");
                missa = missa.replace(/2a.*? -/i, "2a " + titulum_missa + " " + tertia_oratio)
              }
            laudes_post = "<li>- <red>non dicitur </red><i>Quicúmque.</i></li>" + laudes_post;
            }

          // If we need to fill in current Sunday, e.g. on Officium mensis...
          if (missa.match(/-De Dominica-/i) ) {
            dominica = ref_tempo.slice(0, -1) + '0';
            missa = missa.replace(/-De Dominica-/i, days_tempo[dominica]['vesperae']);
            }

          // In MM. maj. and higher, we get rid of 3a de S. Maria (and later all variants)
          if (winner['force'] > 70) missa = missa.replace(/3a De S\. Maria\. |3a B\..?M\..?V\. Concéde nos\.?/i, "");

          // Cleanup:
          missa = missa.replaceAll("  ", " "); missa = missa.replace("..", ".");
          if ( !ref_tempo.match(/(lent|ash|sept)/) ) missa = missa.replace("- Tractus ", ""); // Quatember???

          missa = missa.replace(/- (Ora\.|Oratio) unica/i, "");

          if (winner['missa'] && winner == days_tempo[ref_tempo] && !winner['missa'].match("Glo.") && commemoratio['missa'] && ref_tempo.match("lent") && weekday != 0) missa = translate_feria(ref_tempo) + " - " + missa;

          //// Abbreviations \\\\
          missa = missa.replace(/Epiphaniam\.?/, "Epiph.");
          missa = missa.replace(/Pentecoste(s|n)\.?/, "Pent.");
        }

      /////////////////////////////////
      ///// Commemoratio Vesperæ  /////
      /////////////////////////////////

      // Glossary:
      // vesperae = winner['vesperae']; 
      // comm_vesperae = commemoratio['vesperae']; 
      // vesperae_j = winner_next['vesperae_j'];
      // comm_vesperae_j = commemoratio_next['vesperae_j']; 
      // commemoratio_vesperae = pokud dojde k souběhu j. a ij. Nešpor, tohle je to, co prohrálo

      if (false && (comm_vesperae || commemoratio_vesperae || comm_vesperae_j || commemoratio_next_add)) 
        { 
          if (ref_tempo.match(/lent_5_6/)) comm_vesperae = ""; 

          vesperae = vesperae.replace(/- sine Com\.|sine Com\./, "");
          comm_vesperae = comm_vesperae.replace(/- sine Com.|sine Com./, "");

          comm = commemoratio['vesperae_commemoratio'];
          comm = ( comm == "C1") ? "Ecce ego mitto vos. " : comm;
          comm = ( comm == "C12") ? "Beáti eritis. " : comm;
          comm = ( comm == "C2") ? "Beátur vir. " : comm;
          comm = ( comm == "C2a") ? "Iste Sanctus. " : comm;
          comm = ( comm == "C22") ? "Hic est vere Martyr. " : comm;
          comm = ( comm == "C3") ? "Isti sunt Sancti. " : comm;
          comm = ( comm == "C32") ? "Tradidérunt. " : comm;
          comm = ( comm == "C4") ? "Sacérdos et Póntifex. " : comm;
          comm = ( comm == "C42") ? "Amávit eum Dóminus. " : comm;
          comm = ( comm == "C42a") ? "Dum esset summus Póntifex. " : comm;
          comm = ( comm == "C4d") ? "O Doctor óptime. " : comm;
          comm = ( comm == "C5") ? "Iste cognóvit. " : comm;
          comm = ( comm == "C52") ? "Iste Sanctus. " : comm;
          comm = ( comm == "C6") ? "Veni, sponsa Christi. " : comm;
          comm = ( comm == "C62") ? "Quinque prudéntes Vírgines. " : comm;
          comm = ( comm == "C7") ? "Símile est... hómini. " : comm;
          comm = ( comm == "C8") ? "Pax ætérna. " : comm;
          comm = ( comm == "C82") ? "O quam metuéndus. " : comm;

        if (winner == days_sancto['votiva_bernardi']
         || winner == days_sancto['votiva_sacramentum']) comm = "";

          // O Antiphons in comm. 
          if (winner == days_sancto[ref_sancto] && month_usual_number == 12 && day >= 17 && day <=23 ) {
            comm = comm.replace(/Adv\. <i>.*<\/i>/, "Adv. " + O_ant[day-17]); }

          if (vesperae.match(/Feria/i) && ref_tempo.match(/lent_|ash_/))
             {
              vesperae = vesperae.replace(/Feria/i, comm.replace("Com. ", ""));
              comm = ""; comm_vesperae = "";
             }

          if ( comm.length > 3 ) comm_vesperae = comm;
          if ( comm && comm.length <= 3 ) comm_vesperae = titulum + " " + comm;
          comm_vesperae = comm_vesperae.replace("Com. ", "");

          if (vesperae.match("Com.") && comm_vesperae) 
            { // we need to sort the commemorations according to their force
             if (commemoratio['force'] < winner['force'] ) 
             {
                if (commemoratio['force'] > winner_next['force'] || ref_sancto.match(/06_29/))
                    vesperae = vesperae.replace("Com.", "Com. " + comm_vesperae + " & ");
                else vesperae += " & " + comm_vesperae;
             }
             else if (commemoratio['force'] > 30 && !ref_sancto.match(/06_30/)) vesperae = vesperae.replace("Com.", "Com. " + comm_vesperae + " & ");
             // For 30.6.2024, Comm. of St. Peter should always go first and MM.maj. supersedes the Sunday, but not Pretiosissimum Sanguinem...
             else if ((commemoratio['force'] <= commemoratio_next['force']) || ref_sancto.match(/06_30/)) vesperae += " & " + comm_vesperae;
             else vesperae = vesperae.replace("Com.", "Com. " + comm_vesperae + " & ");
            }
          else if (comm_vesperae) vesperae += " - Com. " + comm_vesperae;

          if (commemoratio_next_add) {
            if (commemoratio_next_add['vesperae_j_commemoratio']) vesperae += " & " + commemoratio_next_add['vesperae_j_commemoratio'].replace(/Com\. /i,"");
            else if (commemoratio_next_add['vesperae_j']) vesperae += " & " + commemoratio_next_add['vesperae_j'].replace(/Com\. /i,"");
            }

          comm = null;
        }
    }

    /// Final commemoration of B.M.V. on Festa xij. Lect. et M. and lower \\\
    laudes_bmv = " B.M.V.";
    vesperae_bmv = " B.M.V.";
    et = " &"
    et1 = " &"
    dash = " - ";
    if ( laudes == "" ) dash = "";
    if ( laudes.match("B.M.V.") ) { laudes_bmv = ""; et = "";}
    if ( winner['header'].match("B.M.V.") ) { laudes_bmv = ""; et = ""; et1 = "";}
    if ( laudes.match(/Com\./) ) et1 = " &";
    
    // Com. B.M.V. ad Laudes 
    if ( false && (winner['force'] < 41 || ref_tempo.match(/ash_1_3/)) 
      && !header.match(/Infra Oct/i) 
      && getComm(laudes) < 2 
      && !ref_sancto.match(/01_05|02_22|05_06/)) 
      // Chair of St. Peter in Antioch; S. John at Latin Gate: Suffrages are left out
      {
      laudes = laudes.replace(/(?: - )?sine Com\.?/, "");
      if ( weekday == 2 && getComm(laudes) < 1 ) laudes_bmv += " & B.\u202FB.\u202FR.";
      if ( weekday == 3 && getComm(laudes) < 1 ) laudes_bmv += " & S. Joseph";
      if ( weekday == 6 && getComm(laudes) < 1 
         && !winner['header'].match("B.M.V.")) laudes_bmv += et1 + " De Pace";
      if ( weekday == 6 && getComm(laudes) < 2 
         && winner['header'].match("B.M.V."))  laudes_bmv += et1 + " De Pace";

      if ( laudes.match("& B.M.V. ") ) laudes = laudes.replace("B.M.V. ", "B.M.V. " + laudes_bmv + " ");
      else if ( laudes.match(/Com\./) ) laudes = laudes + et + laudes_bmv;
      else laudes = laudes + dash + "Com. " + laudes_bmv;
      }


    // Com. B.M.V. ad Vesperas
    et = " &"
    dash = " - ";
    if ( vesperae == "" ) dash = "";
    if ( vesperae.match("B.M.V.") || weekday == 6) { vesperae_bmv = ""; et = "";}
    if ( weekday == 5 && winner_next['force'] < 35 && !vigilia_sabb ) { vesperae_bmv = ""; et = ""; }

    if ( false && ( winner['force'] < 41 || ref_tempo.match(/ash_1_3/)) 
      && (winner_next['force'] < 41 || ref_tempo_next.match(/ash_1_3/)) 
      && !header.match(/Infra Oct/i) && getComm(vesperae) < 2 
      && ((!ref_sancto.match(/02_23/) && !is_leap_year(year)) 
          || (!ref_sancto.match(/02_24/) && is_leap_year(year))) // St. Mathias 
      && !ref_sancto.match(/02_21|05_05/)) // Chair of St. Peter in Antioch; S. John at Latin Gate: Suffrages are left out
      {
      vesperae = vesperae.replace(/(?: - )?sine Com\.?/, "");
      if ( weekday == 1 && getComm(vesperae) < 1 ) vesperae_bmv += et + " B. B. R.";
      if ( weekday == 2 && getComm(vesperae) < 1 ) vesperae_bmv += " & S. Joseph"; 
      if ( weekday == 5 && getComm(vesperae) < 1 
        && !winner_next['header'].match("B.M.V.")) vesperae_bmv += et + " De Pace";
      else if ( weekday == 5 && getComm(vesperae) < 2 
        && winner_next['header'].match("B.M.V."))  vesperae_bmv += et + " De Pace";

      if ( vesperae.match("& B.M.V. ") ) vesperae = vesperae.replace("B.M.V. ", "B.M.V. " + vesperae_bmv + " ");
      else if ( vesperae.match(/Com\./) && vesperae_bmv ) vesperae += " &" + vesperae_bmv;
      else if (vesperae_bmv) vesperae = vesperae + dash + "Com. " + vesperae_bmv;
      }

      
    if ( ref_sancto.match(/09_20v|09_19v/) && quatember_septembris ) 
      {
        laudes = laudes.replace("Vigiliæ S. Matthæi, Ap. et Evang. & ", "")
        if (getComm(laudes) < 2) laudes += "& B.M.V."
        laudes += ' <red>De Vigilia S. Matthæi in Laudibus nihil fit.</red>';
      }


function get_ref_tempo_old(offset, prefix_tempo, week_start, day_start, duration)
  { // Currently, this function works only about a month from the asking date
    // Variables used here can be found in "refresh.js"
    ref_tempo_n = prefix_tempo + (week_start + Math.ceil((i + 1 + day_start + offset) / 7)) + '_' + ((day_start + i + offset) % 7);

      ref_tempo_n = ( ref_tempo_n == "tp_9_0") ? "pa_1_0" : ref_tempo_n;
      if (ref_tempo_n.match("tp_9")) ref_tempo_n = ref_tempo_n.replace("tp_9", "pa_1");
      if (ref_tempo_n.match("tp_10")) ref_tempo_n = ref_tempo_n.replace("tp_10", "pa_2");
      if (ref_tempo_n.match("tp_11")) ref_tempo_n = ref_tempo_n.replace("tp_11", "pa_3");
      if (ref_tempo_n.match("tp_12")) ref_tempo_n = ref_tempo_n.replace("tp_12", "pa_4");
      if (ref_tempo_n.match("tp_13")) ref_tempo_n = ref_tempo_n.replace("tp_13", "pa_5");
      if (ref_tempo_n.match("tp_14")) ref_tempo_n = ref_tempo_n.replace("tp_14", "pa_6");
      if (ref_tempo_n.match("tp_15")) ref_tempo_n = ref_tempo_n.replace("tp_15", "pa_7");
      if (ref_tempo_n.match("tp_16")) ref_tempo_n = ref_tempo_n.replace("tp_16", "pa_8");
      if (ref_tempo_n.match("tp_17")) ref_tempo_n = ref_tempo_n.replace("tp_17", "pa_9");
      if (ref_tempo_n.match("tp_18")) ref_tempo_n = ref_tempo_n.replace("tp_18", "pa_10");
      if (ref_tempo_n.match("tp_19")) ref_tempo_n = ref_tempo_n.replace("tp_19", "pa_11");
      if (ref_tempo_n.match("tp_20")) ref_tempo_n = ref_tempo_n.replace("tp_20", "pa_12");
      if (ref_tempo_n.match("tp_21")) ref_tempo_n = ref_tempo_n.replace("tp_21", "pa_13");

      if ( ref_tempo_n.match("lent_") && (i+offset) > (duration-2) )
        {
          jj = i + offset - duration + 2;

          if ( (i + offset) <= (duration + 56 - 2) )
            { ref_tempo_n = "tp_" + ( Math.ceil(jj / 7) ) + '_' + ((i + offset) % 7); }
          else { ref_tempo_n = "pa_" + ( Math.ceil((0 + jj + 1)/ 7)) + '_' + (jj % 7); } // not tested, probably wrong
        }

      if ( ref_tempo_n.match("ash_") && (i+offset) > (duration-2) )
        {
          jj = i + offset - duration + 2;

          if ( ((i + offset) <= (duration + 42 - 2)) )
            { ref_tempo_n = "lent_" + ( Math.ceil(jj / 7) ) + '_' + ((i + offset + 3) % 7); }
          else { ref_tempo_n = "tp_" + ( Math.ceil((0 + jj + 1)/ 7)) + '_' + (jj % 7); } // not tested, probably wrong
        }

      if ( ref_tempo_n.match("sept_") && (i+offset) > (duration-2) )
        {
          jj = i + offset - duration - 4 + 2;

          if ( (i + offset) < (duration + 4 - 1) ) // post Epiphaniam + Septuagesima
            { ref_tempo_n = "ash_1" + '_' + ((i+offset) % 7); }
          else if ( ((i + offset) >= (duration + 4 - 2)) && ((i + offset) <= (duration + 42 - 2)))
            { ref_tempo_n = "lent_" + ( Math.ceil(jj / 7) ) + '_' + ((i+offset) % 7); }
          else { ref_tempo_n = "tp_" + ( Math.ceil((0 + jj + 1)/ 7)) + '_' + (jj % 7); } // not tested, probably wrong
        }

      if ( ref_tempo_n.match("pe_") && (i+offset) > (duration-2) && month_usual_number < 9 )
        {
          jj = i + offset - duration + 1;

          if ( (i + offset) < (duration + 17 - 1) ) // post Epiphaniam + Septuagesima 
            { ref_tempo_n = "sept_" + ( Math.ceil((jj + 1)/ 7) ) + '_' + (jj % 7); }
          else if ( ((i + offset) >= (duration + 17 - 2)) && ((i + offset) <= (duration + 17 + 4 - 2))) // Septuagesima has 17 days
            { ref_tempo_n = "ash_1" + '_' + (jj % 7);}
          else { ref_tempo_n = "lent_" + ( Math.ceil((jj + 1 - tempus_per_annum_until_septuagesima)/ 7)) + '_' + (jj % 7); }
        }

      if ( ref_tempo_n.match("christmas_") && (i+offset) == (duration-2) ) weekday_end_c = ( ((day_start + i + offset) % 7))
      if ( ref_tempo_n.match("christmas_") && (i+offset) > (duration-2) )
        {
          if ( (i + offset) < (duration + tempus_per_annum_until_septuagesima - 1) ) { 
            jj = i + offset - duration + 3;
            ref_tempo_n = "pe_" + ( 0 + Math.ceil((jj + weekday_end_c + 0)/ 7) - 1) + '_' + ((weekday_end_c + jj - 1) % 7); }
          else { 
            kk = i + offset - christmas_time_duration - tempus_per_annum_until_septuagesima + 1;
            ref_tempo_n = "sept_" + ( 0 + Math.ceil((kk + weekday_end_c + 1)/ 7) - 1) + '_' + ((weekday_end_c + kk) % 7); }
        }

      if ( ref_tempo_n.match("adv_") && (i+offset) == (duration-2) ) weekday_end_a = ( ((day_start + i + offset) % 7))
      if ( ref_tempo_n.match("adv_") && (i+offset) > (duration-2) )
        {
          jj = i + offset - duration + 2; // beginning of Christmas cycle from Advent
          ref_tempo_n = "christmas_" + ( 0 + Math.ceil((jj + day_start + weekday_end_a + 1)/ 7)) + '_' + ((weekday_end_a + jj) % 7);
        }

      if ( month_usual_number > 9 && ref_tempo_n.match("pe_")) {
        ref_tempo_n = ref_tempo_n.replace("pe_7_", "pa_24_");
        ref_tempo_n = ref_tempo_n.replace("pe_8_", "adv_1_");
        ref_tempo_n = ref_tempo_n.replace("pe_9_", "adv_2_");} 

      //ref_tempo_n = ( ref_tempo_n == "ash_2_0") ? "lent_1_0" : ref_tempo_n;
      ref_tempo_n = ( ref_tempo_n == "lent_7_0") ? "tp_1_0" : ref_tempo_n;
      ref_tempo_n = ( ref_tempo_n == "pe_7_0" && month_usual_number > 9) ? "pa_24_0" : ref_tempo_n;
      
      if (ref_tempo_n.match("pa_25_")) ref_tempo_n = ref_tempo_n.replace("pa_25_", "adv_1_");
      if (ref_tempo_n.match("pa_26_")) ref_tempo_n = ref_tempo_n.replace("pa_26_", "adv_2_");
      if (ref_tempo_n.match("pa_27_")) ref_tempo_n = ref_tempo_n.replace("pa_27_", "adv_3_");
      if (ref_tempo_n.match("pa_28_")) ref_tempo_n = ref_tempo_n.replace("pa_28_", "adv_4_");

      return ref_tempo_n;
  }

function antiphon_sabb(sabb_mensis, month_sabb) {
  // sabb_mensis = Saturday in month (1 through 5)
  // month_sabb = month according to the Antiphonary. NB: January = 0!
  month_sabb++;
  // August:
  if (sabb_mensis == 1 && month_sabb == 8) return "Sapiéntia ædificávit.";
  else if (sabb_mensis == 2 && month_sabb == 8) return "Omnis sapiéntia.";
  else if (sabb_mensis == 3 && month_sabb == 8) return "Sapiéntia clámitat.";
  else if (sabb_mensis == 4 && month_sabb == 8) return "Atténde, fili mi.";
  else if (sabb_mensis == 5 && month_sabb == 8) return "Dóminus possédit me.";
  // September
  else if (sabb_mensis == 1 && month_sabb == 9) return "Cum audísset Job.";
  else if (sabb_mensis == 2 && month_sabb == 9) return "Quare detraxístis.";
  else if (sabb_mensis == 3 && month_sabb == 9) return "Ne reminiscáris.";
  else if (sabb_mensis == 4 && month_sabb == 9) return "Adónai.";
  else if (sabb_mensis == 5 && month_sabb == 9) return "Adónai."; // Nisi sit dimitténda eo quod proximior sit Kalendis Octobris.
  // October
  else if (sabb_mensis == 1 && month_sabb == 10) return "Adapériat.";
  else if (sabb_mensis == 2 && month_sabb == 10) return "Exáudiat Dóminus.";
  else if (sabb_mensis == 3 && month_sabb == 10) return "Ornavérunt.";
  else if (sabb_mensis == 4 && month_sabb == 10) return "Tu, Dómine universórum.";
  else if (sabb_mensis == 5 && month_sabb == 10) return "Tua est poténtia."; // Nisi sit dimitténda eo quod proximior sit Kalendis Novembris.
  // November
  else if (sabb_mensis == 1 && month_sabb == 11) return "Vidi Dóminum sedéntem.";
  else if (sabb_mensis == 2 && month_sabb == 11) return "Aspice Dómine.";
  else if (sabb_mensis == 3 && month_sabb == 11) return "Super muros tuos.";
  else if (sabb_mensis == 4 && month_sabb == 11) return "Muro tuo.";
  else if (sabb_mensis == 5 && month_sabb == 11) return "Qui cœlórum cóntines thronos.";
  else return "alia Antiphona."
  }

  function gen_AS(year)
{
  const proper_dates = [[1, 31], [5, 21], [9, 18], [11, 20]];
  const result = [];

  const blocked_temporale =
    /^(?:ash_1_3|tp_6_[456]$|tp_7_|tp_8_|quatember_septembris)/;

  const blocked_dates = new Set(["06_01", "06_28", "09_20"]);

  const data = temporale[year];

  if (!data?.s_bernardi || !data?.ss_sacramenti)
    throw new Error(
      "Generate votive offices before gen_AS(" + year + ")."
    );

  function eligible(candidate, anniversary_month, fallback = false)
  {
    if (candidate.getFullYear() !== year)
      return false;

    const month = candidate.getMonth();
    const ref = get_ref_sancto(0, candidate);
    const entry = data[ref];
    const tempo = days_tempo[entry?.ref_tempo];
    const sancto = days_sancto[ref];

    if (!entry || !tempo)
      throw new Error(
        "Missing temporale data near " + year + " " + ref
      );

    // Seasonal boundaries for January and November.
    if (anniversary_month === 1)
    {
      if (month > 9 || /^(?:lent_)/.test(entry.ref_tempo))
        return false;
    }

    if (anniversary_month === 11)
    {
      if (month < 10 || /^adv_/.test(entry.ref_tempo))
        return false;
    }

    // Check the actual preceding day for Vespers.
    const previous = new Date(candidate);
    previous.setDate(previous.getDate() - 1);

    const previous_ref = get_ref_sancto(0, previous);
    const previous_entry =
      temporale[previous.getFullYear()]?.[previous_ref];

    const previous_tempo = days_tempo[previous_entry?.ref_tempo];
    const previous_sancto = days_sancto[previous_ref];

    if (!previous_entry || !previous_tempo)
      throw new Error(
        "Missing preceding temporale data near " + year + " " + ref
      );

    // Preferred: preceding force < 40.
    // Fallback: preceding force < 85.
    const preceding_limit = fallback ? 75 : 40;

    return (
      candidate.getDay() !== 0
      && candidate.getDay() !== 6
      && !blocked_temporale.test(entry.ref_tempo)
      && (!sancto || sancto.force < 30)
      && (tempo.force < 30
        || /^(?:ash_|lent_._[1-6]$)/.test(entry.ref_tempo))
      && entry.translated.length === 0
      && !blocked_dates.has(ref)
      && ref !== data.s_bernardi[month]
      && ref !== data.ss_sacramenti[month]

      // Preceding-day restriction, relaxed in fallback.
      && (!previous_sancto || previous_sancto.force < preceding_limit)
      && (previous_tempo.force < preceding_limit
        || previous_entry.ref_tempo === "ash_1_3")

      && previous_entry.translated.length === 0
    );
  }

  for (const [month, day] of proper_dates)
  {
    const proper = new Date(year, month - 1, day);
    let found = "";

    // First pass: preferred conditions.
    // Second pass: relaxed preceding-day restriction.
    for (let fallback = 0; fallback <= 1 && !found; fallback++)
    {
      for (let distance = 0; distance < 90 && !found; distance++)
      {
        const offsets = distance === 0
          ? [0]
          : [-distance, distance];

        for (const offset of offsets)
        {
          const candidate = new Date(proper);
          candidate.setDate(proper.getDate() + offset);

          if (eligible(candidate, month, fallback === 1))
          {
            found = get_ref_sancto(0, candidate);
            break;
          }
        }
      }
    }

    if (!found)
      throw new Error(
        "No suitable anniversary date near "
        + year + " " + month + "_" + day
      );

    result[month] = found;
  }

  data.AS = result;
  return result;
}

function gen_OM(year)
{
  const data = temporale[year];
  if (!data?.s_bernardi || !data?.ss_sacramenti || !data?.AS)
    throw new Error("Generate votive offices and gen_AS before gen_OM(" + year + ").");

  const result = Array(12).fill(0);
  const anniversaries = new Set(data.AS.filter(Boolean));
  const blocked_dates = new Set(["02_11", "06_01", "06_28", "08_14", "09_20", "10_02", "11_02"]);
  const blocked_temporale = /^(?:ash_|tp_6_[456]$|tp_7_|tp_8_)/;
  const fallback_2_temporale = /^tp_6_[13]$/;

  // St Matthias has no fixed MM_DD entry, and moves to Monday on Sunday.
  const matthias = new Date(year, 1, is_leap_year(year) ? 25 : 24);
  if (matthias.getDay() === 0) matthias.setDate(matthias.getDate() + 1);
  const matthias_ref = get_ref_sancto(0, matthias);

  function office(candidate)
  {
    const ref = get_ref_sancto(0, candidate);
    const entry = temporale[candidate.getFullYear()]?.[ref];
    const tempo = days_tempo[entry?.ref_tempo];

    if (!entry || !tempo)
      throw new Error("Missing temporale data near " + candidate.getFullYear() + " " + ref);

    const sancto = ref === matthias_ref && candidate.getFullYear() === year
      ? days_sancto.matthias : days_sancto[ref];

    return {ref, entry, tempo, sancto};
  }

  function get_resumed_sundays()
  {
    const reserved = new Set();

    for (let month = 0; month < 12; month++)
    {
      for (let day = 1; day <= new Date(year, month + 1, 0).getDate(); day++)
      {
        const sunday = new Date(year, month, day);
        if (sunday.getDay() !== 0) continue;

        const {tempo, sancto} = office(sunday);
        // The Sunday must have yielded to a higher feast.
        if (!sancto || sancto.force <= tempo.force) continue;

        // Search only Monday through Saturday of the same week.
        for (let offset = 1; offset <= 6; offset++)
        {
          const candidate = new Date(year, month, day + offset);
          if (candidate.getFullYear() !== year) break;
          const {ref, entry, tempo, sancto} = office(candidate);

          if (tempo.force < 30
              && (!sancto || sancto.force < 30)
              && !/Commemoratio et M/i.test(sancto?.rank || "")
              && entry.translated.length === 0)
          {
            reserved.add(ref);
            break;
          }
        }
      }
    }
    return reserved;
  }

  function same_week_as_AS(candidate)
  {
    const sunday = new Date(candidate);
    sunday.setDate(sunday.getDate() - sunday.getDay());

    const saturday = new Date(sunday);
    saturday.setDate(saturday.getDate() + 6);

    return data.AS.some(ref =>
    {
      if (!ref) return false;

      const [month, day] = ref.split("_").map(Number);
      const anniversary = new Date(year, month - 1, day);

      return anniversary >= sunday && anniversary <= saturday;
    });
  }

  const resumed_sundays = get_resumed_sundays();
  //const anniversary_this_week = same_week_as_AS();

  // And now the function

  for (let month = 0; month < 12; month++)
  {
    let fallback_1 = 0;
    let fallback_2 = 0;

    for (let day = 1; day <= new Date(year, month + 1, 0).getDate(); day++)
    {
      const candidate = new Date(year, month, day);
      const weekday = candidate.getDay();

      if (weekday === 0 || weekday === 6) continue;

      const {ref, entry, tempo, sancto} = office(candidate);
      const fallback_2_only = fallback_2_temporale.test(entry.ref_tempo);

      if ((tempo.force >= 30 
            && !/De ea/i.test(tempo.header) 
            && !fallback_2_only)
          || (sancto && sancto.force >= 30
            && (!fallback_2_only 
              || sancto.force > tempo.force))
        || entry.translated.length !== 0
        || blocked_temporale.test(entry.ref_tempo)
        || /Quatt?uor Temporum/i.test(tempo.header || "")
        || blocked_dates.has(ref) || anniversaries.has(ref)
        || ref === data.s_bernardi[month] || ref === data.ss_sacramenti[month]
        || resumed_sundays.has(ref)
        || (weekday === 5 && day <= 7)) continue;

      // Determine whether the candidate has Commemoratio et Missa.
      const comm_et_missa = /Commemoratio et M/i.test(sancto?.rank || "");

      // Check whether the preceding day blocks the preferred selection.
      const previous = new Date(year, month, day - 1);
      const preceding = office(previous);

      const preceded_by_feast =
        preceding.tempo.force >= 40
        || (preceding.sancto && preceding.sancto.force >= 40)
        || preceding.entry.translated.length !== 0;

      const anniversary_this_week = same_week_as_AS(candidate);

      // First fallback: Commemoratio et Missa is permitted,
      // but the preceding day must be free of higher feasts.
      if ( !comm_et_missa 
        && !preceded_by_feast 
        && !fallback_2_only 
        && !anniversary_this_week)
      {
        result[month] = ref;
        break;
      }

      if ((comm_et_missa || anniversary_this_week) 
          && !preceded_by_feast 
          && !fallback_1 
          && !fallback_2_only)
        fallback_1 = ref + " F1";

      // Second fallback: preceding feast restriction is dropped.
      if (!fallback_2)
        fallback_2 = ref + " F2";
    }

    if (!result[month]) result[month] = fallback_1 || fallback_2;
  }

  temporale[year].OM = result;
  return result;
}

//==============================================================
//        Old Anniversarium Solemne (A.S.) routines
//==============================================================

     //////////////////|\\\\\\\\\\\\\\\\\\\\\
    ////////   Anniversarium Solemne  \\\\\\\\
    //\\\\\\\\\\\\\\\\\|//////////////////////

    // Finding a date for January (usually 31.1.)
    //////////////////////////////////////////////
    // Blocking points: the Anniversary date falls: on Fest. iij. Lect. et M. and higher, Sunday, Saturday de Beata, Thursday de SS. Sacramento (1st free Thursday in month exc. June), Tuesday de S. Bernardo (last free Tuesday in month exc. August).
    if (ref_sancto == "12_31") {
      //looking for 31.1. on 1.1., i.e. weekday(31.1.) = weekday(1.1.) + 2
      if (weekday == 6) anniversarium_01 = "02_08"; // 31.1. on Tuesday
      else if (weekday == 1) anniversarium_01 = "02_08"; // 31.1. on Thursday
      else if (weekday == 3) anniversarium_01 = "02_09"; // 31.1. on Saturday | or "02_11"
      else if (weekday == 4) anniversarium_01 = "02_08"; // 31.1. on Sunday
      else if (get_ref_tempo(38,prefix_tempo, week_start, day_start, duration).match("sept") && extra == 1) anniversarium_01 = "02_08"; // 31.1. on the only free Monday before Septuagesima, i.e. place for additional Sunday post Epiph.
      else anniversarium_01 = "01_31";
      }

    if (check_AS)
      { 
      if (ref_sancto == "01_01") vigiliae += " Anniversarium_01 = '" + anniversarium_01 + "'" + " get_ref_tempo(37) = '" + get_ref_tempo(37,prefix_tempo, week_start, day_start, duration) + "'";
      }
    
    if (ref_sancto == "01_31" && anniversarium_01 != "01_31") before = '<div class="small">¶ <red>Solemne Anniversarium Superiorum Defunctorum translatum ad diem ' + anniversarium_01.substring(4,5) + '. Februarii.</red></div>';

    // A. S. Maji. We have to avoid all the Octaves and translated feasts
    /////////////////////////////////////////////////////////////////////
    if (day == 30 && month_usual_number == 4 ) {  
      // we have to start 30.4. to avoid overlap of A.S. and O.M.
      // looking for 21.5. on 1.5., i.e. weekday(21.5.) = weekday(1.5.) - 1
      anniversarium_05 = "";
      ind_as = 1;
      trans_temp = 0;
      date_ss_sacramenti_as = "";
      date_s_bernardi_as = "";
      date_s_bernardi_as_maii = "";
      if (month_usual_number == 4) offset_m = 21; else offset_m = 1;

      // Looking for feasts translated in the Pentecost Octave
      while (get_ref_sancto(ind_as).match(/^05_|^06_/))
        {
        ref_tempo_temp = get_ref_tempo(ind_as,prefix_tempo, week_start, day_start, duration);
        ref_sancto_temp = get_ref_sancto(ind_as);

        if ((ref_tempo_temp.match(/tp_7_6|tp_8_|pa_1_0/)
          && days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] > 60)
          || (ref_tempo_temp.match(/tp_7_6|tp_8_|pa_1_0/) && ref_sancto_temp == "06_01")) 
            { trans_temp++; }
        ind_as++;
        }
      
      // Return the variable to beginning!
      ind_as = 0;
      ref_tempo_temp = get_ref_tempo(offset_m,prefix_tempo, week_start, day_start, duration);

      if (weekday != 0 && weekday != 6 && !ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_/)
        && days_tempo[ref_tempo_temp]['force'] < 30) anniversarium_05 = "05_21"; 
      else {
        while (!anniversarium_05 && ind_as < 90) {
          ref_tempo_temp = get_ref_tempo(offset_m+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(offset_m+ind_as);

          // Looking for Officium SS. Sacramenti
          if (ref_sancto_temp.match(/_01/) || ind_as == 0) {
            date_ss_sacramenti_as = "";
            weekday_as = ref_tempo_temp.slice(-1);
            month_as = ref_sancto_temp.replace(/_.*/, "").replace(/^0/, "");
    
            for (j = 0; j <= 5; j++) {
              offset = ((4 - weekday_as) % 7) + ind_as;
              temp_ss_sacramenti = get_ref_sancto((j*7) + offset);
              temporale_ss_sacramenti = get_ref_tempo((j*7)+offset, prefix_tempo, week_start, day_start, duration);

              if (check_AS) 
                {
                  vigiliae += " j = " + j + ", date = " + temp_ss_sacramenti + ", temporale_ss_sacramenti = " + temporale_ss_sacramenti + "<br>";
                }

              if ( (!days_sancto[temp_ss_sacramenti] || days_sancto[temp_ss_sacramenti]['force'] < 30 )
                && !temporale_ss_sacramenti.match("lent") && days_tempo[temporale_ss_sacramenti] && days_tempo[temporale_ss_sacramenti]['force'] < 30
                && temp_ss_sacramenti.match(month_as + "_") && temp_ss_sacramenti != "11_02"  
                && month_as != 6 // not in June, when the main feast is
                && !(month_as == 12 && temp_ss_sacramenti.replace("12_","") > 17)  
                && !(month_as == 1 && temp_ss_sacramenti.replace("01_","") < 13) )
                date_ss_sacramenti_as = temp_ss_sacramenti; 

              if (date_ss_sacramenti_as) j=5;
            }
        
            if (check_AS) 
                {
                  vigiliae += "<br>Date_ss_sacramenti_as = '" + date_ss_sacramenti_as + "'.";
                }
            //ind_as = 0;
          }

          // Looking for Off. S. Bernardi in May, June and July
          if (ref_sancto_temp.match(/_01/) || ind_as == 0) {
            date_s_bernardi_as = "";
            weekday_as = ref_tempo_temp.slice(-1);
            month_as = ref_sancto_temp.replace(/_.*/, "").replace(/^0/, "");

            if (check_AS) 
                {
                  vigiliae += "<br>ref_tempo_temp = '" + ref_tempo_temp + "' weekday_as = '" + weekday_as + "'. month_as = '" + month_as + "'. ind_as = '" + ind_as +"'.<br>";
                }
      
            for (j = 0; j <= 5; j++) {
              offset = ((9 - weekday_as) % 7) + offset_m + ind_as;
              temp_bernardi = get_ref_sancto((j*7) + offset);
              temporale_bernardi = get_ref_tempo((j*7)+offset, prefix_tempo, week_start, day_start, duration);
              
              if (check_AS) 
                {
                  vigiliae += " j = " + j + ", date = " + temp_bernardi + ", temporale_bernardi = " + temporale_bernardi + "<br>";
                }

            if ( (!days_sancto[temp_bernardi] || days_sancto[temp_bernardi]['force'] < 30 )
              && !temporale_bernardi.match("lent") && days_tempo[temporale_bernardi] && days_tempo[temporale_bernardi]['force'] < 30
             && (day+(j*7)) != OM_date[month_as] && temp_bernardi.match(month_as + "_") && temp_bernardi != "11_02" 
             && !(month_as == 12 && temp_bernardi.replace("12_","") > 17)  
             && !(month_as == 1 && temp_bernardi.replace("01_","") < 13) )
                date_s_bernardi_as = temp_bernardi; }
             
             if (check_AS) 
                {
                  vigiliae += "Date_s_bernardi_as = '" + date_s_bernardi_as + "'.";
                }
            }

          if (!date_s_bernardi_as_maii && date_s_bernardi_as && month_as == 5) {
            date_s_bernardi_as_maii = date_s_bernardi_as;
            //vigiliae += "<br>Date_s_bernardi_as_maii = '" + date_s_bernardi_as_maii + "'.";
            }

          /// Looking for the Anniversary itself

          // TO DO: look for A.S. NOT after a feast or Sunday first. + solve this for going the other way

          if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6/) 
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] < 30))
            && days_tempo[ref_tempo_temp]['force'] < 30
            && !ref_sancto_temp.match(/06_01|06_28/)
            && ref_sancto_temp != date_s_bernardi
            && ref_sancto_temp != date_s_bernardi_as
            && ref_sancto_temp != date_ss_sacramenti_as
            && !yesterday_feast
             ) anniversarium_05 = ref_sancto_temp;

          if (ind_as < 21)
            {
              // Let's define days before 21.5. until 1.5.
              ref_tempo_temp_b = get_ref_tempo(offset_m-ind_as,prefix_tempo, week_start, day_start, duration);
              ref_sancto_temp_b = get_ref_sancto(offset_m-ind_as);

              if (!ref_tempo_temp_b.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6/) 
              && (!days_sancto[ref_sancto_temp_b] || (days_sancto[ref_sancto_temp_b] && days_sancto[ref_sancto_temp_b]['force'] < 30))
              && days_tempo[ref_tempo_temp_b]['force'] < 30
              && !ref_sancto_temp_b.match(/06_01|06_28/)
              && ref_sancto_temp_b != date_s_bernardi_as_maii
              && ref_sancto_temp_b != date_ss_sacramenti_as
              ) anniversarium_05 = ref_sancto_temp_b;

              if (check_AS) 
                {
                  vigiliae += "<br>Ind (-) = " + ind_as + ", '" + ref_tempo_temp_b + "' - '" + ref_sancto_temp_b + "'. trans_temp = '" + trans_temp + "'. Anniversarium_05 = '" + anniversarium_05 + "'. ";
                }
            }

          if (trans_temp) yesterday_feast = true;

          // Moving the date due to translated feasts 
          //-- (anniversarium_05 != ref_sancto_temp_b): going back (it seems) the translations don't matter  
          if (anniversarium_05 && trans_temp && anniversarium_05 != ref_sancto_temp_b) { anniversarium_05 = ""; trans_temp--; }

          // If a feast is currently translated due to Pentecost Octave, it will likely be "unloaded" here
          if (ref_tempo_temp.match(/adv_1_1|tp_2_[123]|pa_1_[123]/) && trans_temp) { trans_temp--; }

          // Looking for eventual Festum xij. Lect. (and higher) to block them for Vesp. Def.
          if ((days_sancto[ref_sancto_temp] 
              && days_sancto[ref_sancto_temp]['force'] >= 40) 
            || (days_tempo[ref_tempo_temp] 
              && days_tempo[ref_tempo_temp]['force'] >= 40))
            yesterday_feast = true;

          // If a feast is currently translated due to Pentecost Octave, it will likely be "unloaded" here
          if (ref_tempo_temp == /pa_1_[123]/ && trans_temp) { trans_temp--; }

          if (check_AS) 
                {
                  vigiliae += "<br>Ind = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + "'. trans_temp = '" + trans_temp + "'. Anniversarium_05 = '" + anniversarium_05 + "'. ";
                }
          ind_as++;
          }
          if (check_AS) 
                {
                  vigiliae += "Anniversarium_05 = " + anniversarium_05;
                }
        }
      }

    if (ref_sancto == "05_21" && anniversarium_05 != "05_21") before = '<div class="small">¶ <red>Solemne Anniversarium Personarum Regularium Ordinis Defunctorum translatum ad diem ' + get_date_from_sancto(anniversarium_05) + '.</red></div>';

    if (check_AS) 
        {
          if (ref_sancto.match(/05_22/) && !anniversarium_05.match(month_usual_number + "_")) anniversarium_05 = "";
        }


    // A. S. Septembris. We have to avoid mainly the Ember Days 
    ///////////////////////////////////////////////////////////
    //if (day == 1 && month_usual_number == 9) {
    if (day == 31 && month_usual_number == 8) {
      anniversarium_09 = "";
      ind_as = 0;
      quat_sept = []; 

      ref_tempo_temp = get_ref_tempo(18,prefix_tempo, week_start, day_start, duration);
      ref_sancto_temp = get_ref_sancto(18); // before was 17

      ///////// Quatuor Temporum Septembris (Quatember) \\\\\\\\\\
      while (!quat_sept[1])
        { // before was 14
          ref_tempo_temp = get_ref_tempo(15+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(15+ind_as);

          if (ref_tempo_temp.match(/_3$/))
            {
              quat_sept[1] = ref_sancto_temp;
              quat_sept[2] = get_ref_sancto(15+ind_as+2);
              quat_sept[3] = get_ref_sancto(15+ind_as+3);
            }
          ind_as++;
        }
      
      if (check_AS) 
        {
          vigiliae += "ref_sancto_temp = " + ref_sancto_temp + "<br>quat_sept[1] = " + quat_sept[1] + ". quat_sept[2] = " + quat_sept[2] + ". quat_sept[3] = " + quat_sept[3] + ". ";
        }

      // Reset the index variable!
      ind_as = 0;

      // If 1. Sept. Wednesday or Thursday, 18. Sept is then Saturday or Sunday
      if (weekday != 3 && weekday != 4 && ref_sancto_temp != date_s_bernardi 
        && ref_sancto_temp != quat_sept[1] && ref_sancto_temp != quat_sept[2] && ref_sancto_temp != quat_sept[3] 
        && days_tempo[ref_tempo_temp]['force'] < 30) anniversarium_09 = "09_18"; 
      else {
        while (!anniversarium_09 && ind_as < 90) {
          ref_tempo_temp = get_ref_tempo(17+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(17+ind_as);

          /// Looking for the Anniversary itself

          //if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6|[0-9]_1/) // including Mondays (Vesp. after Sunday's Vesp.)
          if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6/) 
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] < 30))
            && days_tempo[ref_tempo_temp]['force'] < 30
            && !ref_sancto_temp.match(/09_20/)
            && ref_sancto_temp != date_s_bernardi
            && ref_sancto_temp != date_s_bernardi_as
            && ref_sancto_temp != quat_sept[1] && ref_sancto_temp != quat_sept[2] && ref_sancto_temp != quat_sept[3]
             ) anniversarium_09 = ref_sancto_temp;

          if (check_AS) 
            {
              vigiliae += "<br>Ind = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + "'. trans_temp = '" + trans_temp + "'. Anniversarium_09 = '" + anniversarium_09 + "'. ";
            }

          ind_as++;
          }
        }
        if (check_AS) 
          { 
            vigiliae += "Anniversarium_09 = " + anniversarium_09;
          }
      }

    if (ref_sancto == "09_18" && anniversarium_09 != "09_18") before = '<div class="small">¶ <red>Solemne Anniversarium Fratrum, Parentum et Benefactorum Ordinis Nostri Defunctorum translatum ad diem ' + get_date_from_sancto(anniversarium_09) + '.</red></div>';

    // A. S. Novembris. 
    ///////////////////////////////////////////////////////////
    if (day == 1 && month_usual_number == 11) {
      anniversarium_11 = "";
      ind_as = 0;

      // If 1. Sept. Wednesday or Thursday, 18. Sept is then Saturday or Sunday
      if (weekday != 1 && weekday != 2 && ref_sancto_temp != date_s_bernardi 
        && days_tempo[ref_tempo_temp]['force'] < 30) anniversarium_11 = "11_20"; 
      else {
        while (!anniversarium_11 && ind_as < 90) {
          ref_tempo_temp = get_ref_tempo(19+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(19+ind_as);

          /// Looking for the Anniversary itself

          //if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6|[0-9]_1/) // including Mondays (Vesp. after Sunday's Vesp.)
          if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6/) 
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] < 30))
            && days_tempo[ref_tempo_temp]['force'] < 30
            && !ref_sancto_temp.match(/09_20/)
            && ref_sancto_temp != date_s_bernardi
            && ref_sancto_temp != date_s_bernardi_as
             ) anniversarium_11 = ref_sancto_temp;


          if (check_AS) 
            {
              vigiliae += "<br>Ind = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + "'. trans_temp = '" + trans_temp + "'. Anniversarium_11 = '" + anniversarium_11 + "'. ";
            }

          ind_as++;
          }
        }
        if (check_AS) 
          {
            vigiliae += "Anniversarium_11 = " + anniversarium_11;
          }
      }


//==============================================================
//          Old Officium Mensis (O.M.) routines
//==============================================================


    ///////////////////////////////////////////
    /////   Officium Mensis (computing)   \\\\\
    ////////////////////|\\\\\\\\\\\\\\\\\\\\\\\

    if (is_last_day_of_month()) officium_mensis = "N";

    if ((is_last_day_of_month() || ref_sancto == "01_02")
      && start != christmas_new)
      {
        officium_mensis = "";
        ind_as = 0;
        trans_temp = 0;
        trans_temp_last = -1;
        yesterday_feast = false; // if a day before had xij. Lect., it shouldn't be an O.M.
        sunday_feast = false; // if a Sunday was overruled by a feast, one Feria should be left for the Sunday's Mass

        ref_tempo_temp = get_ref_tempo(1+ind_as,prefix_tempo, week_start, day_start, duration);
        ref_sancto_temp = get_ref_sancto(1+ind_as);

        // Looking for Officium SS. Sacramenti
          date_ss_sacramenti_om = "";
          weekday_as = ref_tempo_temp.slice(-1);
          month_as = ref_sancto_temp.replace(/_.*/, "").replace(/^0/, "");
    
          for (j = 0; j <= 5; j++) {
            offset = ((4 - weekday_as) % 7) + 1 + ind_as;
            temp_ss_sacramenti = get_ref_sancto((j*7) + offset);
            temporale_ss_sacramenti = get_ref_tempo((j*7)+offset, prefix_tempo, week_start, day_start, duration);

            if ( (!days_sancto[temp_ss_sacramenti] || days_sancto[temp_ss_sacramenti]['force'] < 30 )
              && !temporale_ss_sacramenti.match("lent") && days_tempo[temporale_ss_sacramenti] && days_tempo[temporale_ss_sacramenti]['force'] < 30
              && temp_ss_sacramenti.match(month_as + "_") && temp_ss_sacramenti != "11_02"  
              && month_as != 6 // not in June, when the main feast is
              && !(month_as == 12 && temp_ss_sacramenti.replace("12_","") > 17)  
              && !(month_as == 1 && temp_ss_sacramenti.replace("01_","") < 13) )
              date_ss_sacramenti_om = temp_ss_sacramenti; 

            if (date_ss_sacramenti_om) j=5;
          }
        
        if (check_OM) 
          {
            vigiliae += "<br>Date_ss_sacramenti_om = '" + date_ss_sacramenti_om + "'.";
            vigiliae += "<br>Date_ss_sacramenti_fn = '" + get_ss_sacramenti(month+1, year) + "'.";
            vigiliae += "<br>Date_ss_sacramenti[" + year + "] = '" + temporale[year].ss_sacramenti.join(" - ") + "'.";
          }

        ind_as = 0;

        // Looking for Off. S. Bernardi
          date_s_bernardi_om = "";
          weekday_as = ref_tempo_temp.slice(-1);
          month_as = ref_sancto_temp.replace(/_.*/, "").replace(/^0/, "");
      
          for (j = 0; j <= 5; j++) {
            offset = ((9 - weekday_as) % 7) + 1 + ind_as;
            temp_bernardi = get_ref_sancto((j*7) + offset);
            temporale_bernardi = get_ref_tempo((j*7)+offset, prefix_tempo, week_start, day_start, duration);

          if ( (!days_sancto[temp_bernardi] || days_sancto[temp_bernardi]['force'] < 30 )
            && !temporale_bernardi.match("lent") && days_tempo[temporale_bernardi] && days_tempo[temporale_bernardi]['force'] < 30
            && temp_bernardi.match(month_as + "_") && temp_bernardi != "11_02"  
            && month_as != 8 // not in August, when the main feast is
            && !(month_as == 12 && temp_bernardi.replace("12_","") > 17)  
            && !(month_as == 1 && temp_bernardi.replace("01_","") < 13) )
              date_s_bernardi_om = temp_bernardi; 
          }
        
        if (check_OM) 
          {
            vigiliae += "<br>Date_s_bernardi_om = '" + date_s_bernardi_om + "'.";
            vigiliae += "<br>Date_s_bernardi_fn = '" + get_s_bernardi(month+1, year) 
              + " - " + temporale[year].s_bernardi[(month+1)%12] + "'.";
            vigiliae += "<br>Date_s_bernardi[" + year + "] = '" + temporale[year].s_bernardi.join(" - ") + "'.";

            // month+1 is used, because the search runs on the last day of previous month
          }

        ind_as = 1;

        // Looking for feasts translated in the Holy Week, Easter and Pentecost Octave
        if (moved.length > 0) trans_temp = moved.length;

        if (check_OM) 
          {
            vigiliae += "<br>month_as = '" + month_as + "'.";
            if (anniversarium_01) vigiliae += "<br>anniversarium_01 = '" + anniversarium_01 + "'.";
            if (anniversarium_05) vigiliae += "<br>anniversarium_05 = '" + anniversarium_05 + "'.";
            if (anniversarium_09) vigiliae += "<br>anniversarium_09 = '" + anniversarium_09 + "'.";
            if (anniversarium_11) vigiliae += "<br>anniversarium_11 = '" + anniversarium_11 + "'.";
            vigiliae += "<br>Anniversaria[" + year + "] = '" + temporale[year].AS.join(" - ") + "'.";
          }

        while (get_ref_sancto(ind_as).match(month_as + "_"))
          {
          ref_tempo_temp = get_ref_tempo(ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(ind_as);  

          if ((ref_tempo_temp.match(/lent_6_|tp_1|tp_7_6|tp_8_|pa_1_0/)
              && days_sancto[ref_sancto_temp] 
              && days_sancto[ref_sancto_temp]['force'] > 60)
            || (ref_tempo_temp.match(/lent_6_|tp_1|tp_7_6|tp_8_|pa_1_0/) 
              && ref_sancto_temp == "06_01")) 
              { 
                trans_temp++; 
              }

          if (check_OM) 
            {
              if (trans_temp != trans_temp_last)
                {
                  vigiliae += "<br>Transf.: ref_tempo = '" + ref_tempo_temp + "'. ref_sancto = '" + ref_sancto_temp + "'. trans_temp = '" + trans_temp + "'.";
                }
              trans_temp_last = trans_temp;
              
            }

          ind_as++;
          }

          trans_temp_bak = trans_temp; // saving the translated count for the second run

        ind_as = 0;

        //////  The O.M. function's core  \\\\\\\

        while (!officium_mensis && ind_as < 35) {
          ref_tempo_temp = get_ref_tempo(1+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(1+ind_as);
          weekday_as = ref_tempo_temp.slice(-1);

          // Looking for eventual Festum xij. Lect. (and higher) to block them for Vesp. Def.
          if (ind_as == 0 
            && ((days_sancto[ref_sancto] && days_sancto[ref_sancto]['force'] >= 40) 
            || (days_tempo[ref_tempo] && days_tempo[ref_tempo]['force'] >= 40)))
            yesterday_feast = true;

          // Looking for commemorated Sunday, which Officium would have to be resumed before O.M.
          if (ref_tempo_temp.match(/_0/) && days_sancto[ref_sancto_temp]
            && days_tempo[ref_tempo_temp]['force'] < days_sancto[ref_sancto_temp]['force'])
              sunday_feast = true;

          /// Looking for the Anniversary itself: First Run

          if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6|[0-9]_1/) // including Mondays (Vesp. after Sunday's Vesp.)
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] < 30))
            && (days_tempo[ref_tempo_temp]['force'] < 30 || (days_tempo[ref_tempo_temp]['header'].match(/de ea/i) && !days_tempo[ref_tempo_temp]['header'].match(/Vigilia|Rogationum/i)))
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] 
              && !days_sancto[ref_sancto_temp]['rank'].match(/Commemoratio et M/i)))
            && !days_tempo[ref_tempo_temp]['header'].match(/Quatt?uor Temporum/i) 
            && !ref_sancto_temp.match(/01_31|05_21|09_18|11_20|11_02/) // A.S.
            && !ref_sancto_temp.match(/02_01|05_22|09_19|11_03/) // first, exclude days after A.S.
            && !ref_sancto_temp.match(/02_11|08_14|10_02/) // Vigiliae etc.
            && !((ref_sancto_temp.match(/02_2[45]/) && !is_leap_year(year)) || (ref_sancto_temp.match(/02_2[56]/) && is_leap_year(year))) // S. Mathias and day after
            && !ref_tempo_temp.match(/ash_/)
            && ref_sancto_temp != date_s_bernardi_om
            && ref_sancto_temp != date_ss_sacramenti_om
            && ref_sancto_temp != anniversarium_01 && ref_sancto_temp != anniversarium_05
            && ref_sancto_temp != anniversarium_09 && ref_sancto_temp != anniversarium_11
            && !(weekday_as == 5 && ref_sancto_temp.match(/_0[1-7]/)) // First Friday
            && !yesterday_feast
             ) officium_mensis = ref_sancto_temp;

          yesterday_feast = false;
          if (trans_temp) yesterday_feast = true;

          // Moving the date due to translated feasts
          //if (officium_mensis && trans_temp) { officium_mensis = ""; trans_temp--; }
          if (officium_mensis && trans_temp) { officium_mensis = ""; }

          // Deleting O.M. that would sit on a resumed Sunday Office
          if (sunday_feast) { officium_mensis = ""; sunday_feast = false;}

          // If a feast is currently translated due to Pentecost Octave, it will likely be "unloaded" here
          if (ref_tempo_temp.match(/adv_1_1|tp_[23]_[1-6]|pa_1_[123]/) && trans_temp) { trans_temp--; }

          // Looking for eventual Festum xij. Lect. (and higher) to block them for Vesp. Def.
          if ((days_sancto[ref_sancto_temp] 
              && days_sancto[ref_sancto_temp]['force'] >= 40) 
            || (days_tempo[ref_tempo_temp] 
              && days_tempo[ref_tempo_temp]['force'] >= 40))
            yesterday_feast = true;

          if (is_last_day_of_month(ref_sancto_temp)) ind_as = 40;

          if (days_tempo[ref_tempo_temp]) 
            {
              if (days_tempo[ref_tempo_temp]['force'] > 75 )
                header_temp = days_tempo[ref_tempo_temp]['header'];
              else if (/_0$/.test(ref_tempo_temp)) 
                header_temp = shorten_header(days_tempo[ref_tempo_temp]['header']);
              else header_temp = translate_feria(ref_tempo_temp);
            }
          else header_temp = "!!!! MISSING !!!!"

          if (check_OM) 
            {
              if (days_sancto[ref_sancto_temp]) force_temp = days_sancto[ref_sancto_temp]['force'];
              else force_temp = "-";

              trans_temp_text = "";
              if (trans_temp != 0) trans_temp_text = "'. trans_temp = '" + trans_temp;

              vigiliae += "<br>Ind[1] = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + trans_temp_text + "'. Feria = '" + header_temp + '<span class="debug">\t</span>' + "' - Sancto.Force = '" + force_temp + "'. ";
            }
          ind_as++;
          }

      // If we haven't found the O.M., we will try another run with slightly
      // loosened criteria: O.M. can fall right after a feast or A.S.
      if (!officium_mensis)
        { 
          trans_temp = trans_temp_bak;
          ind_as = 0;

        while (!officium_mensis && ind_as < 35) {
          ref_tempo_temp = get_ref_tempo(1+ind_as,prefix_tempo, week_start, day_start, duration);
          ref_sancto_temp = get_ref_sancto(1+ind_as);
          weekday_as = ref_tempo_temp.slice(-1);

          /// Looking for the Anniversary itself: Second Run

          if (!ref_tempo_temp.match(/tp_6_[456]|tp_7_|tp_8_|_0|[0-9]_6/) // including Mondays (Vesp. after Sunday's Vesp.)
            && (!days_sancto[ref_sancto_temp] || (days_sancto[ref_sancto_temp] && days_sancto[ref_sancto_temp]['force'] < 30))
            && (days_tempo[ref_tempo_temp]['force'] < 30 || days_tempo[ref_tempo_temp]['header'].match(/de ea/i) )
            && !days_tempo[ref_tempo_temp]['header'].match(/Quatt?uor Temporum/i) 
            //&& !ref_sancto_temp.match(/01_31|05_21|09_18|11_20|11_02/) // A.S.
            && !ref_sancto_temp.match(/02_11|08_14/) // Vigiliae etc.
            && !((ref_sancto_temp.match(/02_24/) && !is_leap_year(year)) || (ref_sancto_temp.match(/02_25/) && is_leap_year(year))) // S. Mathias only
            && !ref_tempo_temp.match(/ash_/)
            && ref_sancto_temp != date_s_bernardi_om
            && ref_sancto_temp != date_ss_sacramenti_om
            && ref_sancto_temp != anniversarium_01 && ref_sancto_temp != anniversarium_05
            && ref_sancto_temp != anniversarium_09 && ref_sancto_temp != anniversarium_11
            && !(weekday_as == 5 && ref_sancto_temp.match(/_0[1-7]/)) // First Friday
             ) officium_mensis = ref_sancto_temp;

          // Moving the date due to translated feasts
          //if (officium_mensis && trans_temp) { officium_mensis = ""; trans_temp--; }
          if (officium_mensis && trans_temp) { officium_mensis = ""; }

          // If a feast is currently translated due to Pentecost Octave, it will likely be "unloaded" here
          if (ref_tempo_temp.match(/adv_1_1|tp_2_[123]|pa_1_[123]/) && trans_temp) { trans_temp--; }

          if (is_last_day_of_month(ref_sancto_temp)) ind_as = 40;

          if (days_tempo[ref_tempo_temp]) 
            {
              if (days_tempo[ref_tempo_temp]['force'] > 75 )
                header_temp = days_tempo[ref_tempo_temp]['header'];
              else if (/_0$/.test(ref_tempo_temp)) 
                header_temp = shorten_header(days_tempo[ref_tempo_temp]['header']);
              else header_temp = translate_feria(ref_tempo_temp);
            }
          else header_temp = "!!!! MISSING !!!!"

          if (check_OM) 
            {
              //vigiliae += "<br>Ind[2] = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + "'. Feria = '" + header_temp + "'. ";
              if (days_sancto[ref_sancto_temp]) force_temp = days_sancto[ref_sancto_temp]['force'];
              else force_temp = "-";

              trans_temp_text = "";
              if (trans_temp != 0) trans_temp_text = "'. trans_temp = '" + trans_temp;

              vigiliae += "<br>Ind[2] = " + ind_as + ", '" + ref_tempo_temp + "' - '" + ref_sancto_temp + trans_temp_text + "'. Feria = '" + header_temp + '<span class="debug">\t</span>' + "' - Sancto.Force = '" + force_temp + "'. ";
            }

          ind_as++;
          }
        }

        //// If we still haven't found the O.M., we put it (slightly altered)
        //// to the first day in month:
        if (!officium_mensis) 
          {
            if (ref_tempo_temp = get_ref_tempo(1,prefix_tempo, week_start, day_start, duration).match(/_0$/))
              officium_mensis = month_as + "_02i";
            else officium_mensis = month_as + "_01i";
          }

        if (!OM_date[month_as] && !officium_mensis.match(/_0[12]i/)) OM_date[month_as] = officium_mensis[3].replace("0","") + officium_mensis[4];

        if (check_OM) 
          {
            vigiliae += "<br>Officium_mensis = '" + officium_mensis + "'. ";
            vigiliae += "<br>Officium mensis [" + year + "] = '" + temporale[year].OM.join(" - ") + "'.";
            vigiliae += "<br>Anniversaria[" + year + "] = '" + temporale[year].AS.join(" - ") + "'.";
          }
      }



