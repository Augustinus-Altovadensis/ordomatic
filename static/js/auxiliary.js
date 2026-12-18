function weekday_human_readable(weekday) {
  return ['<span class="dominica">Dominica.</span>', 'Feria II.', 'Feria III.', 'Feria IV.', 'Feria V.', 'Feria VI.', 'Sabbato.'][weekday];
}

function weekday_human_short(weekday) {
  return ['<b>DOM.</b>', 'Fer. II.', 'Fer. III.', 'Fer. IV.', 'Fer. V.', 'Fer. VI.', 'Sabb.'][weekday];
}

function month_human_readable(month) {
  return ['Januarius', 'Februarius', 'Martius', 'Aprilis', 'Majus', 'Junius', 'Julius', 'Augustus', 'September', 'October', 'November', 'December'][month];
}

function month_human_readable_uc(month) {
  return ['JANUARIUS', 'FEBRUARIUS', 'MARTIUS', 'APRILIS', 'MAJUS', 'JUNIUS', 'JULIUS', 'AUGUSTUS', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'][month];
}

function month_human_readable_genitive(month) {
  return ['Januarii', 'Februarii', 'Martii', 'Aprilis', 'Maji', 'Junii', 'Julii', 'Augusti', 'Septembris', 'Octobris', 'Novembris', 'Decembris'][month];
}

function get_date_from_sancto(ref_sancto_input) {
  if (ref_sancto_input) return ref_sancto_input[3].replace(/^0/, "") + ref_sancto_input[4] + ". " + month_human_readable_genitive((ref_sancto_input.replace(/_.*/, ""))-1);
}

function liturgical_color(color) {
  if (color == "white" ) { return '<span class="outline">Alb.</span>';}
  if (color == "violet/white" ) { return '<font color="#9c29c1">Viol.</font>/<span class="outline">Alb.</span>';}
  if (color == "violet/red" ) { return '<font color="#9c29c1">Viol.</font>/<font color="red">Rub.</font>';}
  if (color == "pink" ) { return '<font color="pink">Ros.</font>';}
  if (color == "pink/violet" ) { return '<font color="pink">Ros.</font>/<font color="#9c29c1">Viol.</font>';}
  if (color == "red/violet" ) { return '<font color="red">Rub.</font>/<font color="#9c29c1">Viol.</font>';}
  if (color == "green" ) { return '<font color="green">Vir.</font>';}
  if (color == "violet" ) { return '<font color="#9c29c1">Viol.</font>';}
  if (color == "red" ) { return '<font color="red">Rub.</font>';}
  if (color == "black" || color == "black/black" ) { return '<font color="black">Nig.</font>';}
  if (color == "green/black" ) { return '<font color="green">Vir.</font>/<font color="black">Nig.</font>';}
  if (color == "white/black" ) { return '<span class="outline">Alb.</span>/<font color="black">Nig.</font>';}
  if (color == "white/green" ) { return '<span class="outline">Alb.</span>/<font color="green">Vir.</font>';}
  if (color == "white/red" ) { return '<span class="outline">Alb.</span>/<font color="red">Rub.</font>';}
  if (color == "white/violet" ) { return '<span class="outline">Alb.</span>/<font color="#9c29c1">Viol.</font>';}
  if (color == "red/black" ) { return '<font color="red">Rub.</font>/<font color="black">Nig.</font>';}
  if (color == "violet/black" ) { return '<font color="#9c29c1">Viol.</font>/<font color="black">Nig.</font>';}
  if (color == "black/green" ) { return '<font color="black">Nig.</font>/<font color="green">Vir.</font>';}
  //if (color == "black/white" ) { return '<font color="black">Nig.</font>/<span class="outline">Alb.</span>';}
  // This combination probably doesn't make any sense, therefore replacing with pure Black. As a backup, original line kept above.
  if (color == "black/white" ) { return '<font color="black">Nig.</font>';}
  if (color == "black/red" ) { return '<font color="black">Nig.</font>/<font color="red">Rub.</font>';}
  if (color == "black/violet" ) { return '<font color="black">Nig.</font>/<font color="#9c29c1">Viol.</font>';}
  if (color == "blue" ) { return '<font color="blue">Cær.</font>';}
  else { return '<font color="red">A</font><font color="green">li</font><font color="blue">a.</font>: ' + color; }
}

function is_leap_year(year) {
  if ( year % 4 == 0 && year % 100 != 0 ) { return true; }
  else if ( year % 100 == 0 && year % 400 == 0) { return true; }
  else return false;
}

function is_last_day_of_month(ref_tempo_f) {
  if (!ref_tempo_f)
    { 
      month_f = month;
      day_f = day;
    }
  else
    { 
      day_f = ref_tempo_f.replace(/.*_/, "").replace(/^0/, "");
      month_f = ref_tempo_f.replace(/_.*/, "").replace(/^0/, "") - 1;
    }

  if ((month_f == 0 || month_f == 2 || month_f == 4 || month_f == 6 
    || month_f == 7 || month_f == 9 || month_f == 11) && day_f == 31 ) { return true; }
  else if ((month_f == 3 || month_f == 5 || month_f == 8 
    || month_f == 10) && day_f == 30 ) { return true; }
 else if (month_f == 1 && day_f == 29 && is_leap_year(year)) { return true; }
 else if (month_f == 1 && day_f == 28 && !is_leap_year(year)) { return true; }
 else return false;
}

function get_christmas_date(year) {
  return new Date(year, 11, 25);
}

function get_christmas_weekday(christmas) {
  if ( christmas.getDay() == 0 ) return 7;
  else return christmas.getDay();
}

Object.prototype.in = function() {
    for(var i=0; i<arguments.length; i++)
       if(arguments[i] == this) return true;
    return false;
}


function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function get_first_sunday_of_advent(christmas, christmas_weekday) {
  return new Date(christmas - ((21 + christmas_weekday) * 24 * 3600 * 1000));
}

function get_easter_date_old(year) {
  v1 = year - 1900;
  v2 = v1 % 19;
  v3 = Math.floor(((v2 * 7) + 1) / 19);
  v4 = ((v2 * 11) + 4 - v3) % 29;
  v5 = Math.floor(v1 / 4);
  v6 = (v1 + v5 + 31 - v4) % 7
  v7 = 25 - v4 - v6
  if (v7 > 0) { easter_day = v7; } else { easter_day = 31 + v7; }
  if (v7 > 0) { easter_month = 3 } else { easter_month = 2 }
  easter = new Date(year, easter_month, easter_day);
  return (new Date(easter.getTime() - (easter.getTimezoneOffset() * 60 * 1000)));
}

function get_easter_date(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);

  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  //return new Date(year, month - 1, day);
  return new Date(Date.UTC(year, month - 1, day));
}

Date.prototype.getWeek = function() {
  var onejan = new Date(this.getFullYear(),0,1);
  return Math.ceil((((this - onejan) / 86400000) + onejan.getDay()+1)/7);
}

function get_littera_dominicalis(year) {
  var letters = ["A","G","F","E","D","C","B","A"];
  new_year = new Date(year, 0, 1).getDay();
  if (is_leap_year(year)) return letters[new_year]+letters[new_year+1];
  else return letters[new_year];
}

function add_zero(number) {
  zero = '';
  if (number < 10) {
    zero = '0';
  }
  return zero;
}

const matchCount = (str, re) => {
    // str - string
    // re - RegEx
    return str?.match(re)?.length ?? 0;
    };

function getComm(str) {
  // str - string, usually laudes or vesperae
  // Function counts the "&" sign to determine, how many Comm. are present
  count = 0;
  if (str.match("Com. ")) count++;
  if (str.match("sine Com.")) return 0;
  for (ind = 0; ind < str.length; ind++) {
      if (str[ind] == '&') count++ }
  return count;
  };

function roman_upper_to_lower_old(str) {
  str = str.replaceAll("X","x");
  str = str.replaceAll("V","v");
  str = str.replaceAll("C","c");
  str = str.replaceAll("I","i"); 

  var pos = str.lastIndexOf('i');
  if (str.match("i") && pos == ((str.length)-2) )
      str = str.substring(0,pos) + 'j' + str.substring(pos+1);

  return str;
  };

function roman_upper_to_lower(str) {
  return text.replace(/\b[IVXLCDM]+\b/g, numeral =>
    numeral.toLowerCase().replace(/i$/, 'j'));
  };

function roman_lower_to_upper(str) {
  str = str.replaceAll("x","X");
  str = str.replaceAll("v","V");
  str = str.replaceAll("c","C");
  str = str.replaceAll("i","I");
  str = str.replaceAll("j","I");

  return str;
  };

function savePosition() {
    const days = document.querySelectorAll('.d-flex[id^="date-"]');
    const center = window.innerHeight / 4;

    let closest = null;
    let minDistance = Infinity;

    days.forEach(day => {
        const rect = day.getBoundingClientRect();
        const distance = Math.abs(rect.top - center);

        if (distance < minDistance) {
            minDistance = distance;
            closest = day;
        }
    });

    if (!closest) return null;

    return {
        id: closest.id,
        top: closest.getBoundingClientRect().top
    };
}

function restorePosition(position) {
    if (!position) return;

    const day = document.getElementById(position.id);
    if (!day) return;

    const newTop = day.getBoundingClientRect().top;

    window.scrollBy({
        top: newTop - position.top,
        behavior: "instant"
    });
}

function translate_feria(ref_tempo, short) {
  roman_lowercase_numerals = ["j.","ij.","iij.","iv.","v.","vj.","vij.","viij.","ix.","x."];
  ref = ref_tempo.split("_");
  tempus = " ";
  tempus = ( ref[0] == "adv" ) ? " Adv." : tempus;
  tempus = ( ref[0] == "christmas" ) ? " Nat." : tempus;
  tempus = ( ref[0] == "lent" ) ? " Quadr." : tempus;
  tempus = ( ref[0] == "pe" ) ? " post Epiph." : tempus;
  tempus = ( ref_tempo.match("sept_1") ) ? " Septuag." : tempus;
  tempus = ( ref_tempo.match("sept_2") ) ? " Sexag." : tempus;
  tempus = ( ref_tempo.match("sept_3") ) ? " Quinquag." : tempus;
  tempus = ( ref_tempo.match("ash_1_3") ) ? " Cinerum." : tempus;
  tempus = ( ref_tempo.match(/ash_1_[456]/) ) ? " post Cineres." : tempus;
  tempus = ( ref_tempo.match(/lent_5/) ) ? " Passionis." : tempus;
  tempus = ( ref[0] == "tp" ) ? " Paschæ" : tempus;
  tempus = ( ref[0] == "pa" ) ? " post Pent." : tempus;
  if ( ref[0] == "sept" ) 
    feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + " post Dom. " + tempus;
  else if ( ref[0] == "ash" ) 
    feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + tempus;
  else if ( ref[0] == "lent" ) 
    feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + " infra hebd. " + roman_lowercase_numerals[ref[1]-1] + tempus;
  else if ( ref[0].match(/quatember/) ) 
    feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + " Quatuor Temporum"
  else if ( ref[0] == "tp" ) 
    feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + " infra hebd. " + roman_lowercase_numerals[ref[1]-2] + tempus;
  else feria_readable = "Fer. " + roman_lowercase_numerals[ref[2]] + " post Dom. " + roman_lowercase_numerals[ref[1]-1] + tempus;
  if ( ref[2] == "0" ) feria_readable = "Dom. " + roman_lowercase_numerals[ref[1]-1] + tempus;
  feria_short = "Fer. " + roman_lowercase_numerals[ref[2]];

  feria_short = feria_short.replace("Fer. vij.","Sabb.");
  feria_readable = feria_readable.replace("Fer. vij.","Sabb.");
  feria_short = feria_short.replace("Fer. j.","Dom.");
  feria_readable = feria_readable.replace("Fer. j. post ","");
  if (ref_tempo.match(/tp_6_[123]/)) feria_readable = feria_readable.replace("infra hebd. v. Paschæ","Rogationum");

  if (short) return feria_short;
  else return feria_readable;
  }

function antiphon_sabb(sabb_mensis, month_sabb) {
  // sabb_mensis = Saturday in month (1 through 5)
  // month_sabb = month according to the Antiphonary. NB: January = 0

  const antiphonae_sabb = {
    7: [ // August
      "Sapiéntia ædificávit.",
      "Omnis sapiéntia.",
      "Sapiéntia clámitat.",
      "Atténde, fili mi.",
      "Dóminus possédit me."],
    8: [ // September
      "Cum audísset Job.",
      "Quare detraxístis.",
      "Ne reminiscáris.",
      "Adónai.",
      "Adónai."],
    9: [ // October
      "Adapériat.",
      "Exáudiat Dóminus.",
      "Ornavérunt.",
      "Tu, Dómine universórum.",
      "Tua est poténtia."],
    10: [ // November
      "Vidi Dóminum sedéntem.",
      "Aspice Dómine.",
      "Super muros tuos.",
      "Muro tuo.",
      "Qui cœlórum cóntines thronos."]
    };

  return antiphonae_sabb[month_sabb]?.[sabb_mensis - 1] ?? "alia Antiphona.";
  }

function mergeTemporale(data) 
  {
    for (const year in data) {
        temporale[year] ??= {};

        for (const date in data[year]) {
            temporale[year][date] ??= data[year][date];
        }
    }
  }

function get_ref_sancto_old(offset)
  { 
    var date_temp = new Date(date.valueOf());
    date_temp.setDate(date_temp.getDate() + offset);

    day_temp = date_temp.getDate();
    month_temp = date_temp.getMonth() + 1;

    ref_sancto_n = add_zero(month_temp) + month_temp + '_' + add_zero(day_temp) + day_temp;

    return ref_sancto_n;
  }

function get_ref_sancto(offset, start_date = date)
{ // usage: get_ref_sancto(5, new Date(2026, 10, 1)); or without start_date to take current day
    const d = new Date(start_date);
    d.setDate(d.getDate() + offset);

    return String(d.getMonth() + 1).padStart(2, '0') + '_' +
           String(d.getDate()).padStart(2, '0');
}

function get_ref_tempo(t_offset)
  {
    let new_date = new Date(date);
    new_date.setDate(new_date.getDate() + t_offset);
    
    return temporale[new_date.getFullYear()]?.[get_ref_sancto(t_offset)].ref_tempo;
  }

function get_s_bernardi(month, year, start_date = new Date(year, month, 1)) 
{ // Last Tuesday in month not impeded by a feast of iij. or xij. Lessons.

  let date_s_bernardi = "0";
  const start = new Date(start_date);
  const offset = (2 - start.getDay() + 7) % 7;

  for (let j = 0; j <= 5; j++) 
  {
    const candidate = new Date(start);
    candidate.setDate(start.getDate() + offset + j * 7);

    // Stop when we reach the following month.
    if (candidate.getFullYear() !== year ||
        candidate.getMonth() !== month) break;

    const ref_sancto = get_ref_sancto(0, candidate);
    const entry = temporale[year]?.[ref_sancto];
    const ref_tempo = entry?.ref_tempo;

    if (!ref_tempo) continue;

    if (( !days_sancto[ref_sancto] 
        || days_sancto[ref_sancto].force < 30) 
      && !ref_tempo.startsWith("lent") 
      && days_tempo[ref_tempo] 
      && days_tempo[ref_tempo].force < 30 
      && entry.translated.length == 0 
      //&& candidate.getDate() != om_dates[month + 1] 
      && ref_sancto !== "11_02" 
      && month !== 7 
      && !(month === 11 && candidate.getDate() > 17) 
      && !(month === 0 && candidate.getDate() < 13)
      )
        { 
          date_s_bernardi = ref_sancto; 
        }
  }

  return date_s_bernardi;
}

function get_ss_sacramenti(month, year, start_date = new Date(year, month, 1))
{ // First Thursday in month not impeded by a feast of iij. or xij. Lessons.
  const start = new Date(start_date);
  const offset = (4 - start.getDay() + 7) % 7;
  const year_temporale = temporale[year] ?? {};

  const month_Corpus_Christi = Object.keys(year_temporale).find(
    key => year_temporale[key]?.ref_tempo === "pa_1_4")?.slice(0, 2);

  const month_Oct_Corpus_Christi = Object.keys(year_temporale).find(
    key => year_temporale[key]?.ref_tempo === "pa_2_4")?.slice(0, 2);

  for (let j = 0; j < 5; j++)
  {
    const candidate = new Date(start);
    candidate.setDate(start.getDate() + offset + j * 7);

    // Stop when we reach the following month.
    if (candidate.getFullYear() !== year ||
        candidate.getMonth() !== month) break;

    const ref_sancto = get_ref_sancto(0, candidate);
    const entry = year_temporale[ref_sancto];
    const ref_tempo = entry?.ref_tempo;
    const candidate_month = ref_sancto.slice(0, 2);

    if (!ref_tempo) continue;

    if (( !days_sancto[ref_sancto] 
        || days_sancto[ref_sancto].force < 30)
      && !ref_tempo.startsWith("lent")
      && days_tempo[ref_tempo]
      && days_tempo[ref_tempo].force < 30
      && entry.translated.length == 0
      && ref_sancto !== "11_02"
      && candidate_month !== month_Corpus_Christi
      && candidate_month !== month_Oct_Corpus_Christi
      && !(month === 11 && candidate.getDate() > 17)
      && !(month === 0 && candidate.getDate() < 13)
    )
    {
      return ref_sancto;
    }
  }

  return 0;
}

//////////////////////////////////////////////////////////////////
//  Votive offices: Anniversaria Solemnia (gen_AS) and
//  Officium Mensis (gen_OM).
//
//  Both work the same way: build an ordered list of candidate
//  dates, then try a list of "passes" (from strict to relaxed).
//  The first candidate that satisfies a pass wins.
//////////////////////////////////////////////////////////////////

// St Matthias has no fixed MM_DD entry: 24.2. (25.2. in leap years),
// moved to Monday when it falls on Sunday.
function get_matthias_ref(year)
{
  const matthias = new Date(year, 1, is_leap_year(year) ? 25 : 24);
  if (matthias.getDay() === 0) matthias.setDate(matthias.getDate() + 1);
  return get_ref_sancto(0, matthias);
}

// Everything the votive generators need to know about one date.
function votive_day(date)
{
  const year = date.getFullYear();
  const ref = get_ref_sancto(0, date);
  const entry = temporale[year]?.[ref];
  const tempo = days_tempo[entry?.ref_tempo];

  if (!entry || !tempo)
    throw new Error("Missing temporale data near " + year + " " + ref);

  const sancto = ref === get_matthias_ref(year)
    ? days_sancto.matthias
    : days_sancto[ref];

  return {
    date, ref, entry, tempo, sancto,
    month: date.getMonth(),     // 0-based
    weekday: date.getDay(),
  };
}

// Is the preceding day (i.e. 1st Vespers) taken by an office
// of force >= limit, or by a pending translated feast?
// Ash Wednesday does not count: its Vespers are de feria.
function preceded_by_feast(day, limit)
{
  const date = new Date(day.date);
  date.setDate(date.getDate() - 1);
  const prev = votive_day(date);

  return (prev.tempo.force >= limit && prev.entry.ref_tempo !== "ash_1_3")
    || (prev.sancto && prev.sancto.force >= limit)
    || prev.entry.translated.length !== 0;
}

// Conditions common to all votive offices.
function votive_basic_free(day, data, blocked_dates, blocked_temporale)
{
  return day.weekday !== 0 && day.weekday !== 6     // not Sunday nor Saturday de Beata
    && day.entry.translated.length === 0
    && !blocked_temporale.test(day.entry.ref_tempo)
    && !blocked_dates.has(day.ref)
    && day.ref !== data.s_bernardi[day.month]
    && day.ref !== data.ss_sacramenti[day.month];
}

// Try the passes in order; within a pass, the dates in order.
// Returns {ref, pass} or null.
function votive_find(dates, passes)
{
  for (let pass = 0; pass < passes.length; pass++)
    for (const date of dates)
      if (passes[pass](votive_day(date)))
        return { ref: get_ref_sancto(0, date), pass };

  return null;
}

function gen_AS(year)
{
  const data = temporale[year];

  if (!data?.s_bernardi || !data?.ss_sacramenti)
    throw new Error("Generate votive offices before gen_AS(" + year + ").");

  // [month (1-12), day] of the proper dates.
  const proper_dates = [[1, 31], [5, 21], [9, 18], [11, 20]];
  const max_distance = 90;

  const blocked_temporale =
    /^(?:ash_1_3|tp_6_[456]$|tp_7_|tp_8_|quatember_septembris)/;
  const blocked_dates = new Set(["06_01", "06_28", "09_20"]);

  // Seasonal limits for single anniversaries.
  const in_season = {
    // January: not in Lent, and not back in Nov./Dec.
    1:  day => day.month <= 9 && !/^lent_/.test(day.entry.ref_tempo),
    // November: not in October, nor in Advent.
    11: day => day.month >= 10 && !/^adv_/.test(day.entry.ref_tempo),
  };

  // The day itself must be a feria or a Commemoratio;
  // the Lenten ferias (de ea) are allowed.
  function free(day, anniversary_month)
  {
    return (in_season[anniversary_month]?.(day) ?? true)
      && votive_basic_free(day, data, blocked_dates, blocked_temporale)
      && (!day.sancto || day.sancto.force < 30)
      && (day.tempo.force < 30
        || /^(?:ash_|lent_._[1-6]$)/.test(day.entry.ref_tempo));
  }

  const result = [];

  for (const [month, day] of proper_dates)
  {
    // Candidates: the proper date, then +1, -1, +2, -2, ...
    // (a later date is preferred to an equally distant earlier one).
    const dates = [];
    for (let distance = 0; distance < max_distance; distance++)
      for (const offset of distance === 0 ? [0] : [distance, -distance])
      {
        const date = new Date(year, month - 1, day + offset);
        if (date.getFullYear() === year) dates.push(date);
      }

    const found = votive_find(dates, [
      // Preferred: the preceding day below 12 Lessons.
      d => free(d, month) && !preceded_by_feast(d, 40),
      // Fallback: the preceding day may have 12 Lessons, but no higher feast.
      d => free(d, month) && !preceded_by_feast(d, 75),
    ]);

    if (!found)
      throw new Error("No suitable anniversary date near "
        + year + " " + month + "_" + day);

    result[month] = found.ref;     // indexed by month 1-12
  }

  data.AS = result;
  return result;
}

function gen_OM(year)
{
  const data = temporale[year];

  if (!data?.s_bernardi || !data?.ss_sacramenti || !data?.AS)
    throw new Error("Generate votive offices and gen_AS before gen_OM(" + year + ").");

  const anniversaries = new Set(data.AS.filter(Boolean));
  const blocked_dates =
    new Set(["02_11", "06_01", "06_28", "08_14", "09_20", "10_02", "11_02"]);
  const blocked_temporale = /^(?:ash_|tp_6_[456]$|tp_7_|tp_8_)/;
  // Rogationes Ferias usable only as a last resort.
  const last_resort_temporale = /^tp_6_[13]$/;

  // A Sunday impeded by a higher feast is resumed on the first
  // free weekday of the same week: those days are reserved.
  const resumed_sundays = new Set();

  for (let date = new Date(year, 0, 1); date.getFullYear() === year;
       date.setDate(date.getDate() + 1))
  {
    if (date.getDay() !== 0) continue;

    const sunday = votive_day(date);
    if (!sunday.sancto || sunday.sancto.force <= sunday.tempo.force) continue;

    for (let offset = 1; offset <= 6; offset++)
    {
      const candidate = new Date(date);
      candidate.setDate(candidate.getDate() + offset);
      if (candidate.getFullYear() !== year) break;

      const day = votive_day(candidate);
      if (day.tempo.force < 30
          && (!day.sancto || day.sancto.force < 30)
          && !/Commemoratio et M/i.test(day.sancto?.rank || "")
          && day.entry.translated.length === 0)
      {
        resumed_sundays.add(day.ref);
        break;
      }
    }
  }

  // Anniversarium Solemne in the same week (Sunday to Saturday)?
  function anniversary_this_week(day)
  {
    const sunday = new Date(day.date);
    sunday.setDate(sunday.getDate() - day.weekday);
    const saturday = new Date(sunday);
    saturday.setDate(saturday.getDate() + 6);

    return [...anniversaries].some(ref =>
    {
      const [month, dd] = ref.split("_").map(Number);
      const anniversary = new Date(year, month - 1, dd);
      return anniversary >= sunday && anniversary <= saturday;
    });
  }

  const last_resort = day => last_resort_temporale.test(day.entry.ref_tempo);
  const comm_et_missa = day => /Commemoratio et M/i.test(day.sancto?.rank || "");

  function free(day)
  {
    const lr = last_resort(day);

    return votive_basic_free(day, data, blocked_dates, blocked_temporale)
      && !anniversaries.has(day.ref)
      && !resumed_sundays.has(day.ref)
      && !(day.weekday === 5 && day.date.getDate() <= 7)    // First Friday
      && !/Quatt?uor Temporum/i.test(day.tempo.header || "")
      && (day.tempo.force < 30 || /De ea/i.test(day.tempo.header) || lr)
      && (!day.sancto || day.sancto.force < 30
        || (lr && day.sancto.force <= day.tempo.force));
  }

  const passes = [
    // Preferred: a free day, preceding day free, no Commemoratio
    // et Missa, no Anniversary in the same week.
    d => free(d) && !last_resort(d) && !preceded_by_feast(d, 40)
      && !comm_et_missa(d) && !anniversary_this_week(d),
    // F1: Commemoratio et Missa or an Anniversary in the week permitted.
    d => free(d) && !last_resort(d) && !preceded_by_feast(d, 40),
    // F2: the preceding day no longer matters.
    d => free(d),
  ];
  const labels = ["", "F1", "F2"];

  const result = Array(12).fill(0);     // "MM_DD" of each month, 0 if none
  const fallback = Array(12).fill("");  // which pass found it: "", "F1", "F2"

  for (let month = 0; month < 12; month++)
  {
    const dates = [];
    for (let date = new Date(year, month, 1); date.getMonth() === month;
         date.setDate(date.getDate() + 1))
      dates.push(new Date(date));

    const found = votive_find(dates, passes);

    if (found)
    {
      result[month] = found.ref;
      fallback[month] = labels[found.pass];
    }
    else
      console.warn("gen_OM: no Officium Mensis found for " + year + "/" + (month + 1));
  }

  data.OM = result;
  data.OM_fallback = fallback;
  return result;
}

function get_winner(ref_tempo, ref_sancto) {
  winner = days_tempo[ref_tempo];
  if (!days_tempo[ref_tempo]) { 
    winner = days_sancto[ref_sancto]; 
  }
  if (days_sancto[ref_sancto] && days_tempo[ref_tempo] 
    && days_sancto[ref_sancto]['force'] > days_tempo[ref_tempo]['force']) {
    winner = days_sancto[ref_sancto];
  } 
  return winner;
}

function get_commemoratio(ref_tempo, ref_sancto) {
  // In Traditional Rites, after the winner is determined, the "loser" is commemorated. 
  // Only if the "loser" is a common Feria, we don't commemorate it.
  winner = days_tempo[ref_tempo];
  commemoratio = "";

  if (days_sancto[ref_sancto] && days_tempo[ref_tempo] 
    && days_sancto[ref_sancto]['force'] > days_tempo[ref_tempo]['force']) {
      winner = days_sancto[ref_sancto]; 
    }
  if (winner == days_sancto[ref_sancto] && days_tempo[ref_tempo]['force'] != 10) { 
      commemoratio = days_tempo[ref_tempo];
    }
  if (winner == days_tempo[ref_tempo]) { 
      commemoratio = days_sancto[ref_sancto];
    }
  return commemoratio;
}

// Officium mensis ("MM_DD") of the month in which `d` falls, or "" if none.
function get_OM(d = date)
{
  return temporale[d.getFullYear()]?.OM?.[d.getMonth()] || "";
}

// Is the day `offset` days from `start_date` the day of Officium mensis?
// is_officium_mensis()  -> today,  is_officium_mensis(1) -> tomorrow.
function is_officium_mensis(offset = 0, start_date = date)
{
  const d = new Date(start_date);
  d.setDate(d.getDate() + offset);
  const om = get_OM(d);
  return om !== "" && om === get_ref_sancto(0, d);
}
