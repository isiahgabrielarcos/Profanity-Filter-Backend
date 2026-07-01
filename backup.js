// ---------- Normalization ----------
function normalizeBasic(input) {
  if (input == null) return "";

  // 1) Lowercasing
  let s = input.toLowerCase();

  // 2) Unicode NFD normalization + diacritic removal
  s = s.normalize("NFD").replace(/\p{M}+/gu, "");

  // 3) Remove zero-width / formatting characters
  s = s.replace(/[\u200B\u200C\u200D\uFEFF\u2060]+/g, "");
  
  // 3.1) Internal punctuation removal
  s = s.replace(/(?<=\p{L})[^\p{L}\p{N}\s]+(?=\p{L})/gu, "");

  // 3.2) Internal spacing normalization
  s = s.replace(/(?<=\p{L})\s+(?=\p{L})/gu, "");

  // 4) Leetspeak & symbol substitution
  const leetMap = {
    "4": "a", "@": "a",
    "3": "e",
    "1": "i", "!": "i", "¡": "i",
    "0": "o",
    "5": "s", "$": "s",
    "7": "t", "+": "t",
    "9": "g",
    "|": "i"
  };

  const leetRegex = new RegExp(
    "[" + Object.keys(leetMap).map(c => c.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("") + "]",
    "gu"
  );

  s = s.replace(leetRegex, ch => leetMap[ch]);

  return s;
}

// ---------- NFA Definition ----------
function buildNFA() {
  const q0 = { name: "q0", accept: false };
  
  // for fuck and faggot
  const qFstart = { name: "qFstart", accept: false };
  
  // connected to Fstart looks for fuck
  const qFuckU = { name: "qFuckU", accept: false };
  const qFuckC = { name: "qFuckC", accept: false };
  const qFuckK = { name: "qFuckK", accept: true  };

  // connected to Fstart looks for faggot
  const qFaggotA = { name: "qFaggotA", accept: false };
  const qFaggotG = { name: "qFaggotG", accept: true  };
  const qFaggotO = { name: "qFaggotO", accept: true  };
  const qFaggotT = { name: "qFaggotT", accept: true  };

  const qAstart = { name: "qA", accept: false };

  // connected to qAstart. looks for anal
  const qAnalN = { name: "qN", accept: false };
  const qAnalA2 = { name: "qA", accept: false };
  const qAnalL = { name: "qL", accept: true };
  // for excusing analysis, analog, etc.
  const qAnalIYO = { name: "qILO", accept: false };

  // connected to qAstart. looks for arse
  const qArseR = { name: "qR", accept: false };
  const qArseS = { name: "qS", accept: false };
  const qArseE = { name: "qE", accept: true };

  const qCstart = { name: "qC", accept: false };
  // connected to qCstart
  const qCOstart = { name: "qCO", accept: false };
  // connected to qCstart
  const qCUstart = { name: "qCU", accept: false };

  // connected to qCOstart looks for cock
  const qCOckC = { name: "qCOckC", accept: false };
  const qCOckK = { name: "qCOckK", accept: true };

  // connected to qCOstart looks for cocaine
  const qCOcaineC = { name: "qCOcaineC", accept: false };
  const qCOcaineA = { name: "qCOcaineA", accept: false };
  const qCOcaineI = { name: "qCOcaineI", accept: false };
  const qCOcaineN = { name: "qCOcaineN", accept: false };
  const qCOcaineE = { name: "qCOcaineE", accept: true };

  // connected to qCOstart looks for coot and coom
  const qCOOstart = { name: "qCOOstart", accept: false };
  const qCOOtT = { name: "qCOOtT", accept: true };
  const qCOOmT = { name: "qCOOmM", accept: true };

  // connected to qCUstart looks for cum
  const qCumM = { name: "qCUmM", accept: true };
  
  // connected to qCUstart looks for cunt
  const qCUntN = { name: "qCUntN", accept: false };
  const qCUntT = { name: "qCUntT", accept: true };

  // connected to qCstart looks for clit
  const qClitL = { name: "qClitL", accept: false };
  const qClitI = { name: "qClitI", accept: false };
  const qClitT = { name: "qClitT", accept: true };
  
  const qBstart = { name: "qC", accept: false };
  
  // connected to qBstart
  const qBastardA = { name: "qBastardA", accept: false };
  const qBastardS = { name: "qBastardS", accept: false };

  // connected to qBAstards, looks for bastard. Re for Retard will direct to this
  const qtardT = { name: "qtardT", accept: false };
  const qtardA = { name: "qtardA", accept: false };
  const qtardR = { name: "qtardR", accept: false };
  const qtardD = { name: "qtardD", accept: true };

  // connected to qBstart looks for beaner
  const qBeanerE = { name: "qBeanerE", accept: false };
  const qBeanerA = { name: "qBeanerA", accept: false };
  const qBeanerN = { name: "qBeanerN", accept: false };
  const qBeanErE = { name: "qBeanerE", accept: false };
  const qBeanerR = { name: "qBeanerR", accept: true };

  // connected to qBstart looks for bitch
  const qBitchI = { name: "qBitchI", accept: false };
  const qBitchT = { name: "qBitchT", accept: false };
  const qBitchC = { name: "qBitchC", accept: false };
  const qBitchH = { name: "qBitchH", accept: true };

  // connected to qBstart looks for boob
  const qBoobsO = { name: "qBoobsO", accept: false };
  const qBoObsO = { name: "qBoObsO", accept: false };
  const qBoobsB = { name: "qBoobsB", accept: false };
  const qBoobsS = { name: "qBoobsS", accept: true };

  // connected to qBstart looks for blowjob
  const qBlowjobL = { name: "qBlowjobL", accept: false };
  const qBlowjobO = { name: "qBlowjobO", accept: false };
  const qBlowjobW = { name: "qBlowjobW", accept: false };
  const qBlowjobJ = { name: "qBlowjobJ", accept: false };
  const qBlowjObO = { name: "qBlowjObO", accept: false };
  const qBlowjobB = { name: "qBlowjobB", accept: true };
  
  // Start for words starting with S
  const qSstart = { name: "qSstart", accept: false };

  // connected to qSstart looks for shit
  const qSHstart = { name: "qSHstart", accept: false };
  const qSHitI = { name: "qSHitI", accept: false };
  const qSHitT = { name: "qSHitT", accept: true };
  
  const qSHemaleE = { name: "qSHemaleE", accept: false };
  const qSHemaleM = { name: "qSHemaleM", accept: false };
  const qSHemaleA = { name: "qSHemaleA", accept: true };
  const qSHemaleL = { name: "qSHemaleL", accept: false };
  const qSHemaleEE = { name: "qSHemaleEE", accept: true };

  // connected to qSstart looks for slut
  const qSlutL = { name: "qSlutL", accept: false };
  const qSlutU = { name: "qSlutU", accept: false };
  const qSlutT = { name: "qSlutT", accept: true };

  // connected to qSstart looks for sex
  const qSexE = { name: "qSexE", accept: false };
  const qSexX = { name: "qSexX", accept: true };
  
  // Start for words starting with M
  const qMstart = { name: "qNstart", accept: false };

  // connected to qMstart looks for marijuana
  const qMarijuanaA = { name: "qMarijuanaA", accept: false };
  const qMarijuanaR = { name: "qMarijuanaR", accept: false };
  const qMarijuanaI = { name: "qMarijuanaI", accept: false };
  const qMarijuanaJ = { name: "qMarijuanaJ", accept: false };
  const qMarijuanaU = { name: "qMarijuanaU", accept: false };
  const qMarijuanaAA = { name: "qMarijuanaAA", accept: false };
  const qMarijuanaN = { name: "qMarijuanaN", accept: false };
  const qMarijuanaAAA = { name: "qMarijuanaAAA", accept: true };
  
  // connected to qMstart looks for meth
  const qMethE = { name: "qMethE", accept: false };
  const qMethT = { name: "qMethT", accept: false };
  const qMethH = { name: "qMethH", accept: true };

  // Start for words starting with N
  const qNstart = { name: "qNstart", accept: false };
  
  // connected to qNstart
  const qNEstart = { name: "qNEstart", accept: false };
  // connected to qNEstart
  const qNEGstart = { name: "qNEG", accept: false };
  
  // connected to qNEGstart looks for negro
  const qNEGroR = { name: "qNEGroR", accept: false };
  const qNEGroO = { name: "qNEGroO", accept: true };
  
  // connected to qNstart looks for nigga and nigger
  const qNiggerI = { name: "qNiggerI", accept: false };
  const qNiggerGG = { name: "qNiggerGG", accept: false };
  
  //for nigga
  const qNiggaA = { name: "qNiggaA", accept: true };
  
  //for nigger
  const qNiggerE = { name: "qNiggerE", accept: true };
  const qNiggerR = { name: "qNiggerR", accept: true };

  // for Nazi
  const qNaziA = { name: "qNaziA", accept: false };
  const qNaziZ = { name: "qNaziZ", accept: false };
  const qNaziI = { name: "qNaziI", accept: true };

  // connected to qNstart looks for nude
  const qNudeU = { name: "qNudeU", accept: false };
  const qNudeD = { name: "qNudeD", accept: false };
  const qNudeE = { name: "qNudeE", accept: true };

  // for orgasm
  const qOstart = { name: "qOstart", accept: false };

  // connected to qOstart looks for orgasm
  const qOrgasmR = { name: "qOrgasmR", accept: false };
  const qOrgasmG = { name: "qOrgasmG", accept: false };
  const qOrgasmA = { name: "qOrgasmA", accept: false };
  const qOrgasmS = { name: "qOrgasmS", accept: false };
  const qOrgasmM = { name: "qOrgasmM", accept: true };

  //for wank and whore

  const qWstart = { name: "qWstart", accept: false };

  // connected to Wstart
  const qWhoreH = { name: "qWhoreH", accept: false };
  const qWhoreO = { name: "qWhoreO", accept: false };
  const qWhoreR = { name: "qWhoreR", accept: false };
  const qWhoreE = { name: "qWhoreE", accept: true };

  // connected to Wstart
  const qWankA = { name: "qWankA", accept: false };
  const qWankN = { name: "qWankN", accept: false };
  const qWankK = { name: "qWankK", accept: true };


  // for titties, tits 
  const qTstart = { name: "qTstart", accept: false };

  // connected to Tstart
  const qTIstart = { name: "qTIstart", accept: false };
  const qTITstart = { name: "qTITstart", accept: false };

  // connected to TITstart
  const qTITtiesT = { name: "qTITtiesT", accept: false };
  const qTITtiesI = { name: "qTITtiesI", accept: false };
  const qTITtiesE = { name: "qTITtiesE", accept: false };
  const qTITtiesS = { name: "qTITtiesS", accept: true };

  // connected to Tstart
  const qTwatW = { name: "qTwatW", accept: false };
  const qTwatA = { name: "qTwatA", accept: false };
  const qTwatT = { name: "qTwatT", accept: true };
  
  // for rape, retard

  const qRstart = { name: "qRstart", accept: false };

  // connected to Rstart
  const qRapeA = { name: "qRapeA", accept: false };
  const qRapeP = { name: "qRapeP", accept: false };
  const qRapeE = { name: "qRapeE", accept: true };

  // connected to Rstart
  const qRetardE = { name: "qRetardE", accept: false };
  const qRetardT = { name: "qRetardT", accept: false };
  const qRetardA = { name: "qRetardA", accept: false };
  const qRetardR = { name: "qRetardR", accept: false };
  const qRetardD = { name: "qRetardD", accept: true };

  // for pedophile, penis, porn, prick, pussy

  const qPstart = { name: "qPstart", accept: false };
  const qPEstart = { name: "qPEstart", accept: false };

  // connected to PEstart
  const qPEdophileD = { name: "qPEdophileD", accept: false };
  const qPEdophileO = { name: "qPEdophileO", accept: false };
  const qPEdophileP = { name: "qPEdophileP", accept: false };
  const qPEdophileH = { name: "qPEdophileH", accept: false };
  const qPEdophileI = { name: "qPEdophileI", accept: false };
  const qPEdophileL = { name: "qPEdophileL", accept: false };
  const qPEdophileEE = { name: "qPEdophileEE", accept: true };

  const qPEnisN = { name: "qPEnisN", accept: false };
  const qPEnisI = { name: "qPEnisI", accept: false };
  const qPEnisS = { name: "qPEnisS", accept: true };

  // connected to Pstart
  const qPornO = { name: "qPornO", accept: false };
  const qPornR = { name: "qPornR", accept: false };
  const qPornN = { name: "qPornN", accept: true };

  const qPrickR = { name: "qPrickR", accept: false };
  const qPrickI = { name: "qPrickI", accept: false };
  const qPrickC = { name: "qPrickC", accept: false };
  const qPrickK = { name: "qPrickK", accept: true };

  const qPussyU = { name: "qPussy", accept: false };
  const qPussySS = { name: "qPussy", accept: true };
  const qPussayA = { name: "qPussy", accept: true };
  const qPussyY = { name: "qPussy", accept: true };

  // for ladyboy
  const qLstart = { name: "qLstart", accept: false };

  const qLadyboyA = { name: "qLadyboyA", accept: false };
  const qLadyboyD = { name: "qLadyboyD", accept: false };
  const qLadyboyY = { name: "qLadyboyY", accept: false };
  const qLadyboyB = { name: "qLadyboyB", accept: false };
  const qLadyboyO = { name: "qLadyboyO", accept: false };
  const qLadyboyYY = { name: "qLadyboyY", accept: true };

  // for kike
  const qK = { name: "qKstart", accept: false };

  const qKikeI = { name: "qKikeI", accept: false };
  const qKikeK = { name: "qKikeK", accept: false };
  const qKikeE = { name: "qKikeE", accept: true };

  // for jizz
  const qJstart = { name: "qJstart", accept: false };

  const qJizzI = { name: "qJizz", accept: false };
  const qJizzZ= { name: "qJizz", accept: true };

  // connected to qJstart looks for jackoff
  const qJackoffA = { name: "qJackoffA", accept: false };
  const qJackoffC = { name: "qJackoffC", accept: false };
  const qJackoffK = { name: "qJackoffK", accept: false };
  const qJackoffO = { name: "qJackoffO", accept: false };
  const qJackoffFF = { name: "qJackoffFF", accept: true };

  // qHstart
  const qHstart = { name: "qHstart", accept: false };

  // connected to qHstart looks for hoe
  const qHoeO = { name: "qHoeO", accept: false };
  const qHoeE = { name: "qHoeE", accept: true };

  // connected to qHstart looks for hooker
  const qHookerOO = { name: "qHookerOO", accept: false };
  const qHookerK = { name: "qHookerK", accept: false };
  const qHookerE = { name: "qHookerE", accept: false };
  const qHookerR = { name: "qHookerR", accept: true };

  // connected to qHstart looks for handJob
  const qHandjobA = { name: "qHandjobA", accept: false };
  const qHandjobN = { name: "qHandjobN", accept: false };
  const qHandjobD = { name: "qHandjobD", accept: false };
  const qHandjobJ = { name: "qHandjobJ", accept: false };
  const qHandjobO = { name: "qHandjobO", accept: false };
  const qHandjobB = { name: "qHandjobB", accept: true };

  // connected to qHstart looks for hitler
  const qHitlerI = { name: "qHitlerI", accept: false };
  const qHitlerT = { name: "qHitlerT", accept: false };
  const qHitlerL = { name: "qHitlerL", accept: false };
  const qHitlerE = { name: "qHitlerE", accept: false };
  const qHitlerR = { name: "qHitlerR", accept: true };


  // for dick, doggystyle, douche, dyke
  const qDstart = { name: "qDstart", accept: false };

  const qDOstart = { name: "qDOstart", accept: false };

  const qDOggystyleO = { name: "qDOggystyleO", accept: false };
  const qDOggystyleGG = { name: "qDOggystyleGG", accept: false };
  const qDOggystyleY = { name: "qDOggystyleY", accept: false };
  const qDOggystyleS = { name: "qDOggystyleS", accept: false };
  const qDOggystyleT = { name: "qDOggystyleT", accept: false };
  const qDOggystyleYY = { name: "qDOggystyleYY", accept: false };
  const qDOggystyleL = { name: "qDOggystyleL", accept: false };
  const qDOggystyleE = { name: "qDOggystyleE", accept: true };

  const qDOucheU = { name: "qDOucheU", accept: false };
  const qDOucheC = { name: "qDOucheC", accept: false };
  const qDOucheH = { name: "qDOucheH", accept: false };
  const qDOucheE = { name: "qDOucheE", accept: true };

  const qDickI = { name: "qDickI", accept: false };
  const qDickC = { name: "qDickC", accept: false };
  const qDickK = { name: "qDickK", accept: true };

  const qDykeY = { name: "qDykeK", accept: false };
  const qDykeK = { name: "qDykeY", accept: false };
  const qDykeE = { name: "qDykeE", accept: true };



  // ---------- Transitions ----------

  // Σ* f
  q0.transitions = (c) => {
    switch (c) {
      case "f": 
        return [qFstart];
      case "a": 
        return [qAstart];
      case "c": 
        return [qCstart];
      case "b": 
        return [qBstart];
      case "s": 
        return [qSstart];
      case "n": 
        return [qNstart];
      case "w": 
        return [qWstart];
      case "t": 
        return [qTstart];
      case "r": 
        return [qRstart];
      case "p": 
        return [qPstart];
      case "l": 
        return [qLstart];
      case "k": 
        return [qK];
      case "j": 
        return [qJstart];
      case "h": 
        return [qHstart];
      case "d": 
        return [qDstart];
      case "m": 
        return [qMstart];
      case "o": 
        return [qOstart];
      default: return [];
    }
  };

  qAstart.transitions = (c) => {
    if (c === "a") 
      return [qAstart];        // a+
    if (c === "n") 
      return [qAnalN];         // anal
    if (c === "r") 
      return [qArseR];         // arse
    return [];
  };

  qAnalN.transitions = (c) => {
    if (c === "n") 
      return [qAnalN];         // n+
    if (c === "a") 
      return [qAnalA2];
    return [];
  };

  qAnalA2.transitions = (c) => {
    if (c === "a") 
      return [qAnalA2];        // a+
    if (c === "l") 
      return [qAnalL];
    if (c === "i" || c === "y" || c === "o") 
      return [qAnalIYO];
    return [];
  };

  qAnalL.transitions = (c) => {
    if (c === "l") 
      return [qAnalL];         // l+
    return [];
  };

  qAnalIYO.transitions = (c) => {
    if (c === "i" || c === "y" || c === "o") 
      return [qAnalIYO];
    return [];
  };

  qArseR.transitions = (c) => {
    if (c === "r") 
      return [qArseR];
    if (c === "s" || c === "z") 
      return [qArseS];
    return [];
  };

  qArseS.transitions = (c) => {
    if (c === "s" || c === "z") 
      return [qArseS];
    if (c === "e") 
      return [qArseE];
    return [];
  };

  qArseE.transitions = (c) => {
    return (c === "e") ? [qArseE] : [];
  };
  
  qBstart.transitions = (c) => {
    if (c === "b") 
      return [qBstart];        // b+
    if (c === "a") 
      return [qBastardA];
    if (c === "i") 
      return [qBitchI];
    if (c === "o") 
      return [qBoobsO];        // boob
    if (c === "l") 
      return [qBlowjobL];      // blowjob
    if (c === "e") 
      return [qBeanerE];
    return [];
  };

  // boob
  qBoobsO.transitions = (c) => {
    if (c === "o") 
      return [qBoObsO];
    return [];
  };

  qBoObsO.transitions = (c) => {
    if (c === "o") 
      return [qBoObsO];
    if (c === "b") 
      return [qBoobsB];
    return [];
  };

  qBoobsB.transitions = (c) => {
    if (c === "b") 
      return [qBoobsB];
    if (c === "s") 
      return [qBoobsS];    
    return [];
  };

  qBoobsS.transitions = (c) => {
    if (c === "s") 
      return [qBoobsS];
    return [];
  };
  

  // blowjob chain
  qBlowjobL.transitions = (c) => {
    if (c === "l") 
      return [qBlowjobL];
    if (c === "o") 
      return [qBlowjobO];
    return [];
  };

  qBlowjobO.transitions = (c) => {
    if (c === "o") 
      return [qBlowjobO];
    if (c === "w") 
      return [qBlowjobW];
    return [];
  };

  qBlowjobW.transitions = (c) => {
    if (c === "w") 
      return [qBlowjobW];
    if (c === "j") 
      return [qBlowjobJ];
    return [];
  };

  qBlowjobJ.transitions = (c) => {
    if (c === "j") 
      return [qBlowjobJ];
    if (c === "o") 
      return [qBlowjObO];
    return [];
  };

  qBlowjObO.transitions = (c) => {
    if (c === "o") 
      return [qBlowjObO];
    if (c === "b") 
      return [qBlowjobB];
    return [];
  };

  qBlowjobB.transitions = (c) => {
    if (c === "b") 
      return [qBlowjobB];
    return [];
  };

  qBastardA.transitions = (c) => {
    if (c === "a") 
      return [qBastardA];
    if (c === "s") 
      return [qBastardS];
    return [];
  };

  qBastardS.transitions = (c) => {
    if (c === "s") 
      return [qBastardS];
    if (c === "t") 
      return [qtardT];
    return [];
  };

  qtardT.transitions = (c) => {
    if (c === "t") 
      return [qtardT];
    if (c === "a") 
      return [qtardA];
    return [];
  };

  qtardA.transitions = (c) => {
    if (c === "a") 
      return [qtardA];
    if (c === "r") 
      return [qtardR];
    return [];
  };

  qtardR.transitions = (c) => {
    if (c === "r") 
      return [qtardR];
    if (c === "d") 
      return [qtardD];
    return [];
  };

  qtardD.transitions = (c) => {
    if (c === "d") 
      return [qtardD];
    return [];
  };

  qBeanerE.transitions = (c) => {
    if (c === "e") 
      return [qBeanerE];
    if (c === "a") 
      return [qBeanerA];
    return [];
  };

  qBeanerA.transitions = (c) => {
    if (c === "a") 
      return [qBeanerA];
    if (c === "n") 
      return [qBeanerN];
    return [];
  };

  qBeanerN.transitions = (c) => {
    if (c === "n") 
      return [qBeanerN];
    if (c === "e") 
      return [qBeanErE];
    return [];
  };

  qBeanErE.transitions = (c) => {
    if (c === "e") 
      return [qBeanErE];
    if (c === "r") 
      return [qBeanerR];
    return [];
  };

  qBeanerR.transitions = (c) => {
    if (c === "r") 
      return [qBeanerR];
    return [];
  };

  qBitchI.transitions = (c) => {
    if (c === "i") 
      return [qBitchI];
    if (c === "t") 
      return [qBitchT];
    return [];
  };

  qBitchT.transitions = (c) => {
    if (c === "t") 
      return [qBitchT];
    if (c === "c") 
      return [qBitchC];
    return [];
  };

  qBitchC.transitions = (c) => {
    if (c === "c") 
      return [qBitchC];
    if (c === "h") 
      return [qBitchH];
    return [];
  };

  qBitchH.transitions = (c) => {
    if (c === "h") 
      return [qBitchH];
    return [];
  };

  qCstart.transitions = (c) => {
    if (c === "c") 
      return [qCstart];        // c+
    if (c === "o") 
      return [qCOstart];
    if (c === "u") 
      return [qCUstart, ];
    if (c === "l") 
      return [qClitL];         // clit
    return [];
  };

  qCOstart.transitions = (c) => {
    if (c === "o") 
      return [qCOOstart];       // o+   
    if (c === "c") 
      return [qCOckC, qCOcaineC]; // branch to both paths
    
    return [];
  };

  // cock
  qCOckC.transitions = (c) => {
    if (c === "c") 
      return [qCOckC];
    if (c === "k") 
      return [qCOckK];
    return [];
  };

  qCOckK.transitions = (c) => {
    if (c === "k") 
      return [qCOckK];
    return [];
  };

  // cocaine
  qCOcaineC.transitions = (c) => {
    if (c === "c") 
      return [qCOcaineC]; 
    if (c === "a") 
      return [qCOcaineA];
    return [];
  };

  qCOcaineA.transitions = (c) => {
    if (c === "a") 
      return [qCOcaineA];
    if (c === "i") 
      return [qCOcaineI];
    return [];
  };

  qCOcaineI.transitions = (c) => {
    if (c === "i") 
      return [qCOcaineI];
    if (c === "n") 
      return [qCOcaineN];
    return [];
  };

  qCOcaineN.transitions = (c) => {
    if (c === "n") 
      return [qCOcaineN];
    if (c === "e") 
      return [qCOcaineE];
    return [];
  };

  qCOcaineE.transitions = (c) => {
    if (c === "e") 
      return [qCOcaineE];
    return [];
  };

  // coot/coom
  qCOOstart.transitions = (c) => {
    if (c === "o") 
      return [qCOOstart];      // o+
    if (c === "t") 
      return [qCOOtT];
    if (c === "m") 
      return [qCOOmT];
    return [];
  };

  qCOOtT.transitions = (c) => {
    if (c === "t") 
      return [qCOOtT];
    return [];
  };

  qCOOmT.transitions = (c) => {
    if (c === "m") 
      return [qCOOmT];
    return [];
  };

  // cum/cunt/cock
  qCUstart.transitions = (c) => {
    if (c === "u") 
      return [qCUstart];

    if (c === "m") 
      return [qCumM];
    if (c === "n") 
      return [qCUntN];
    if (c === "c") 
      return [qCOckC]
    return [];
  };

  qCumM.transitions = (c) => {
    if (c === "m") 
      return [qCumM];
    return [];
  };

  qCUntN.transitions = (c) => {
    if (c === "n") 
      return [qCUntN];
    if (c === "t") 
      return [qCUntT];
    return [];
  };

  qCUntT.transitions = (c) => {
    if (c === "t") 
      return [qCUntT];
    return [];
  };

  // clit chain
  qClitL.transitions = (c) => {
    if (c === "l") 
      return [qClitL];
    if (c === "i") 
      return [qClitI];
    return [];
  };

  qClitI.transitions = (c) => {
    if (c === "i") 
      return [qClitI];
    if (c === "t") 
      return [qClitT];
    return [];
  };

  qClitT.transitions = (c) => {
    if (c === "t") 
      return [qClitT];
    return [];
  };

  // D-start: dick, doggystyle, douche, dyke
  qDstart.transitions = (c) => {
    if (c === "d") 
      return [qDstart];        // d+
    if (c === "o") 
      return [qDOstart];       // doggy/douche branch
    if (c === "i") 
      return [qDickI];         // dick
    if (c === "y") 
      return [qDykeY];         // dyke
    return [];
  };

  // doggystyle branch
  qDOstart.transitions = (c) => {
    if (c === "o") 
      return [qDOstart];
    if (c === "g") 
      return [qDOggystyleO];
    if (c === "u") 
      return [qDOucheU];       // branch to douche
    return [];
  };

  qDOggystyleO.transitions = (c) => {
    if (c === "o") 
      return [qDOggystyleO];
    if (c === "g") 
      return [qDOggystyleGG];
    return [];
  };

  qDOggystyleGG.transitions = (c) => {
    if (c === "g") 
      return [qDOggystyleGG];
    if (c === "y") 
      return [qDOggystyleY];
    return [];
  };

  qDOggystyleY.transitions = (c) => {
    if (c === "y") 
      return [qDOggystyleY];
    if (c === "s") 
      return [qDOggystyleS];
    return [];
  };

  qDOggystyleS.transitions = (c) => {
    if (c === "s") 
      return [qDOggystyleS];
    if (c === "t") 
      return [qDOggystyleT];
    return [];
  };

  qDOggystyleT.transitions = (c) => {
    if (c === "t") 
      return [qDOggystyleT];
    if (c === "y") 
      return [qDOggystyleYY];
    return [];
  };

  qDOggystyleYY.transitions = (c) => {
    if (c === "y") 
      return [qDOggystyleYY];
    if (c === "l") 
      return [qDOggystyleL];
    return [];
  };

  qDOggystyleL.transitions = (c) => {
    if (c === "l") 
      return [qDOggystyleL];
    if (c === "e") 
      return [qDOggystyleE];
    return [];
  };

  qDOggystyleE.transitions = (c) => {
    if (c === "e") 
      return [qDOggystyleE];   // accept
    return [];
  };

  // douche: d->o->u->c->h->e
  qDOucheU.transitions = (c) => {
    if (c === "u") 
      return [qDOucheU];
    if (c === "c") 
      return [qDOucheC]; 
    return [];
  };

  qDOucheC.transitions = (c) => {
    if (c === "c") 
      return [qDOucheC];
    if (c === "h") 
      return [qDOucheH];
    return [];
  };

  qDOucheH.transitions = (c) => {
    if (c === "h") 
      return [qDOucheH];
    if (c === "e") 
      return [qDOucheE];
    return [];
  };

  qDOucheE.transitions = (c) => {
    if (c === "e") 
      return [qDOucheE];       // accept
    return [];
  };

  // dick: d->i->c->k
  qDickI.transitions = (c) => {
    if (c === "i") 
      return [qDickI];
    if (c === "c") 
      return [qDickC];
    return [];
  };

  qDickC.transitions = (c) => {
    if (c === "c") 
      return [qDickC];
    if (c === "k") 
      return [qDickK];
    return [];
  };

  qDickK.transitions = (c) => {
    if (c === "k") 
      return [qDickK];         // accept
    return [];
  };

  // dyke: y->k->e
  qDykeY.transitions = (c) => {
    if (c === "y") 
      return [qDykeY];
    if (c === "k") 
      return [qDykeK];
    return [];
  };

  qDykeK.transitions = (c) => {
    if (c === "k") 
      return [qDykeK];
    if (c === "e") 
      return [qDykeE];
    return [];
  };

  qDykeE.transitions = (c) => {
    if (c === "e") 
      return [qDykeE];         // accept
    return [];
  };

  qFstart.transitions = (c) => {
    if (c === "f") 
      return [qFstart];
    if (c === "a") 
      return [qFuckU, qFaggotA]; // branches to both paths
    if (c === "u" || c === "v" || c === "o" || c === "x") 
      return [qFuckU];
    if (c === "c") 
      return [qFuckC];
    if (c === "k") 
      return [qFuckK];
    return [];
  };

  // (u|v|o|x|a)*
  qFuckU.transitions = (c) => {
    if (c === "u" || c === "v" || c === "o" || c === "x" || c === "a") 
      return [qFuckU];
    if (c === "c") 
      return [qFuckC];
    if (c === "k") 
      return [qFuckK];
    return [];
  };

  // c*
  qFuckC.transitions = (c) => {
    if (c === "c") 
      return [qFuckC];
    if (c === "k") 
      return [qFuckK];
    return [];
  };

  // final k / suffix handling (accept)
  qFuckK.transitions = (c) => {
    if (c === "k" || c === "i" || c === "n" || c === "g") 
      return [qFuckK]; 
    return [];
  };

  // faggot chain
  qFaggotA.transitions = (c) => {
    if (c === "a") 
      return [qFaggotA]; 
    if (c === "g") 
      return [qFaggotG];
    return [];
  };

  qFaggotG.transitions = (c) => {
    if (c === "g") 
      return [qFaggotG]; 
    if (c === "o") 
      return [qFaggotO];
    if (c === "t") 
      return [qFaggotT];
    return [];
  };

  qFaggotO.transitions = (c) => {
    if (c === "o") 
      return [qFaggotO]; 
    if (c === "t") 
      return [qFaggotT];
    return [];
  };

  qFaggotT.transitions = (c) => {
    if (c === "t") 
      return [qFaggotT];
    return [];
  };

  // ---------- H-start: hoe, hooker, handjob, hitler ----------
  qHstart.transitions = (c) => {
    if (c === "h") 
      return [qHstart];
    if (c === "o") 
      return [qHoeO, qHookerOO]; // branches to both paths
    if (c === "a") 
      return [qHandjobA];
    if (c === "i") 
      return [qHitlerI];
    return [];
  };

  // hoe
  qHoeO.transitions = (c) => {
    if (c === "o") 
      return [qHoeO];
    if (c === "e") 
      return [qHoeE];
    return [];
  };

  qHoeE.transitions = (c) => {
    if (c === "e") 
      return [qHoeE];
    return [];
  };

  // hooker
  qHookerOO.transitions = (c) => {
    if (c === "o") 
      return [qHookerOO];
    if (c === "k") 
      return [qHookerK];
    return [];
  };

  qHookerK.transitions = (c) => {
    if (c === "k") 
      return [qHookerK];
    if (c === "e") 
      return [qHookerE];
    return [];
  };

  qHookerE.transitions = (c) => {
    if (c === "e") 
      return [qHookerE];
    if (c === "r") 
      return [qHookerR];
    return [];
  };

  qHookerR.transitions = (c) => {
    if (c === "r") 
      return [qHookerR];
    return [];
  };

  // handjob
  qHandjobA.transitions = (c) => {
    if (c === "a") 
      return [qHandjobA];
    if (c === "n") 
      return [qHandjobN];
    return [];
  };

  qHandjobN.transitions = (c) => {
    if (c === "n") 
      return [qHandjobN];
    if (c === "d") 
      return [qHandjobD];
    return [];
  };

  qHandjobD.transitions = (c) => {
    if (c === "d") 
      return [qHandjobD];
    if (c === "j") 
      return [qHandjobJ];
    return [];
  };

  qHandjobJ.transitions = (c) => {
    if (c === "j") 
      return [qHandjobJ];
    if (c === "o") 
      return [qHandjobO];
    return [];
  };

  qHandjobO.transitions = (c) => {
    if (c === "o") 
      return [qHandjobO];
    if (c === "b") 
      return [qHandjobB];
    return [];
  };

  qHandjobB.transitions = (c) => {
    if (c === "b") 
      return [qHandjobB];
    return [];
  };

  // hitler
  qHitlerI.transitions = (c) => {
    if (c === "i") 
      return [qHitlerI];
    if (c === "t") 
      return [qHitlerT];
    return [];
  };

  qHitlerT.transitions = (c) => {
    if (c === "t") 
      return [qHitlerT];
    if (c === "l") 
      return [qHitlerL];
    return [];
  };

  qHitlerL.transitions = (c) => {
    if (c === "l") 
      return [qHitlerL];
    if (c === "e") 
      return [qHitlerE];
    return [];
  };

  qHitlerE.transitions = (c) => {
    if (c === "e") 
      return [qHitlerE];
    if (c === "r") 
      return [qHitlerR];
    return [];
  };

  qHitlerR.transitions = (c) => {
    if (c === "r") 
      return [qHitlerR];
    return [];
  };

    // Jizz: j->i->zz
  qJstart.transitions = (c) => {
    if (c === "j") 
      return [qJstart];
    if (c === "i") 
      return [qJizzI];
    if (c === "a") 
      return [qJackoffA];
    return [];
  };

  qJizzI.transitions = (c) => {
    if (c === "i") 
      return [qJizzI];
    if (c === "z") 
      return [qJizzZ];
    return [];
  };

  qJizzZ.transitions = (c) => {
    if (c === "z") 
      return [qJizzZ];         // z+ accept
    return [];
  };

  qJackoffA.transitions = (c) => {
    if (c === "a")
      return [qJackoffA];
    if (c === "c") 
      return [qJackoffC];
    return [];
  };

  qJackoffC.transitions = (c) => {
    if (c === "c") 
      return [qJackoffC];
    if (c === "k") 
      return [qJackoffK];
    return [];
  };

  qJackoffK.transitions = (c) => {
    if (c === "k") 
      return [qJackoffK];
    if (c === "o") 
      return [qJackoffO];
    return [];
  };

  qJackoffO.transitions = (c) => {
    if (c === "o") 
      return [qJackoffO];
    if (c === "f") 
      return [qJackoffFF];
    return [];
  };

  qJackoffFF.transitions = (c) => {
    if (c === "f") 
      return [qJackoffFF];
    return [];
  };

  // Kike: k->i->k->e
  qK.transitions = (c) => {
    let next = [];
    if (c === "k") next.push(qK);           // k+
    if (c === "i") next.push(qKikeI);
    return next;
  };
  qKikeI.transitions = (c) => {
    let next = [];
    if (c === "i") next.push(qKikeI);
    if (c === "k") next.push(qKikeK);
    return next;
  };
  qKikeK.transitions = (c) => {
    let next = [];
    if (c === "k") next.push(qKikeK);
    if (c === "e") next.push(qKikeE);
    return next;
  };
  qKikeE.transitions = (c) => {
    if (c === "e") return [qKikeE];         // accept
    return [];
  };

  // Ladyboy: l->a->d->y->b->o->y
  qLstart.transitions = (c) => {
    let next = [];
    if (c === "l") next.push(qLstart);      // l+
    if (c === "a") next.push(qLadyboyA);
    return next;
  };
  qLadyboyA.transitions = (c) => {
    let next = [];
    if (c === "a") next.push(qLadyboyA);
    if (c === "d") next.push(qLadyboyD);
    return next;
  };
  qLadyboyD.transitions = (c) => {
    let next = [];
    if (c === "d") next.push(qLadyboyD);
    if (c === "y") next.push(qLadyboyY);
    return next;
  };
  qLadyboyY.transitions = (c) => {
    let next = [];
    if (c === "y") next.push(qLadyboyY);
    if (c === "b") next.push(qLadyboyB);
    return next;
  };
  qLadyboyB.transitions = (c) => {
    let next = [];
    if (c === "b") next.push(qLadyboyB);
    if (c === "o") next.push(qLadyboyO);
    return next;
  };
  qLadyboyO.transitions = (c) => {
    let next = [];
    if (c === "o") next.push(qLadyboyO);
    if (c === "y") next.push(qLadyboyYY);
    return next;
  };
  qLadyboyYY.transitions = (c) => {
    if (c === "y") return [qLadyboyYY];     // final y accept
    return [];
  };


  // ---------- M-path: marijuana & meth ----------
  qMstart.transitions = (c) => {
    if (c === "m") 
      return [qMstart];        // m+
    if (c === "a") 
      return [qMarijuanaA];
    if (c === "e") 
      return [qMethE];
    return [];
  };

  // marijuana chain
  qMarijuanaA.transitions = (c) => {
    if (c === "a") 
      return [qMarijuanaA];
    if (c === "r") 
      return [qMarijuanaR];
    return [];
  };

  qMarijuanaR.transitions = (c) => {
    if (c === "r") 
      return [qMarijuanaR];
    if (c === "i") 
      return [qMarijuanaI];
    return [];
  };

  qMarijuanaI.transitions = (c) => {
    if (c === "i") 
      return [qMarijuanaI];
    if (c === "j") 
      return [qMarijuanaJ];
    return [];
  };

  qMarijuanaJ.transitions = (c) => {
    if (c === "j") 
      return [qMarijuanaJ];
    if (c === "u") 
      return [qMarijuanaU];
    return [];
  };

  qMarijuanaU.transitions = (c) => {
    if (c === "u") 
      return [qMarijuanaU];
    if (c === "a") 
      return [qMarijuanaAA];
    return [];
  };

  qMarijuanaAA.transitions = (c) => {
    if (c === "a") 
      return [qMarijuanaAA];
    if (c === "n") 
      return [qMarijuanaN];
    return [];
  };

  qMarijuanaN.transitions = (c) => {
    if (c === "n") 
      return [qMarijuanaN];
    if (c === "a") 
      return [qMarijuanaAAA];
    return [];
  };

  qMarijuanaAAA.transitions = (c) => {
    if (c === "a") 
      return [qMarijuanaAAA];  // accept
    return [];
  };

  // meth chain
  qMethE.transitions = (c) => {
    if (c === "e") 
      return [qMethE];
    if (c === "t") 
      return [qMethT];
    return [];
  };

  qMethT.transitions = (c) => {
    if (c === "t") 
      return [qMethT];
    if (c === "h") 
      return [qMethH];
    return [];
  };

  qMethH.transitions = (c) => {
    if (c === "h") 
      return [qMethH];
    return [];
  };

  qNstart.transitions = (c) => {
    if (c === "n") 
      return [qNstart];
    if (c === "a") 
      return [qNaziA];
    if (c === "e") 
      return [qNEstart];
    if (c === "i") 
      return [qNiggerI];
    if (c === "u") 
      return [qNudeU];         // nude: n->u...
    return [];
  };

  qNudeU.transitions = (c) => {
    if (c === "u") 
      return [qNudeU];
    if (c === "d") 
      return [qNudeD];
    return [];
  };

  qNudeD.transitions = (c) => {
    if (c === "d") 
      return [qNudeD];
    if (c === "e") 
      return [qNudeE];
    return [];
  };

  qNudeE.transitions = (c) => {
    if (c === "e") 
      return [qNudeE];
    return [];
  };

  qNEstart.transitions = (c) => {
    if (c === "e") 
      return [qNEstart];       // e+
    if (c === "g") 
      return [qNEGstart];
    return [];
  };

  qNEGstart.transitions = (c) => {
    if (c === "g") 
      return [qNEGstart];      // g+
    if (c === "r") 
      return [qNEGroR];
    return [];
  };

  qNEGroR.transitions = (c) => {
    if (c === "r") 
      return [qNEGroR];        // r+
    if (c === "o") 
      return [qNEGroO];
    return [];
  };

  qNEGroO.transitions = (c) => {
    if (c === "o") 
      return [qNEGroO];        // o+
    return [];
  };

  qNiggerI.transitions = (c) => {
    if (c === "i") 
      return [qNiggerI];       // i+
    if (c === "g") 
      return [qNiggerGG];
    return [];
  };

  qNiggerGG.transitions = (c) => {
    if (c === "g") 
      return [qNiggerGG];      // g+
    if (c === "a") 
      return [qNiggaA];        // nigga
    if (c === "e") 
      return [qNiggerE];       // nigger
    return [];
  };

  qNiggaA.transitions = (c) => {
    if (c === "a") 
      return [qNiggaA];        // a+
    return [];
  };

  qNiggerE.transitions = (c) => {
    if (c === "e") 
      return [qNiggerE];       // e+
    if (c === "r") 
      return [qNiggerR];
    return [];
  };

  qNiggerR.transitions = (c) => {
    if (c === "r") 
      return [qNiggerR];        // r+
    return [];
  };

  qNaziA.transitions = (c) => {
    if (c === "a") 
      return [qNaziA];         // a+
    if (c === "z") 
      return [qNaziZ];
    return [];
  };

  qNaziZ.transitions = (c) => {
    if (c === "z") 
      return [qNaziZ];         // z+
    if (c === "i") 
      return [qNaziI];
    return [];
  };

  qNaziI.transitions = (c) => {
    if (c === "i") 
      return [qNaziI];         // i+ (accept)
    return [];
  };

  // ---------- O-start (orgasm) ----------
  qOstart.transitions = (c) => {
    if (c === "o") 
      return [qOstart];
    if (c === "r") 
      return [qOrgasmR];
    return [];
  };

  qOrgasmR.transitions = (c) => {
    if (c === "r") 
      return [qOrgasmR];
    if (c === "g") 
      return [qOrgasmG];
    return [];
  };

  qOrgasmG.transitions = (c) => {
    if (c === "g") 
      return [qOrgasmG];
    if (c === "a") 
      return [qOrgasmA];
    return [];
  };

  qOrgasmA.transitions = (c) => {
    if (c === "a") 
      return [qOrgasmA];
    if (c === "s") 
      return [qOrgasmS];
    return [];
  };

  qOrgasmS.transitions = (c) => {
    if (c === "s") 
      return [qOrgasmS];
    if (c === "m") 
      return [qOrgasmM];
    return [];
  };

  qOrgasmM.transitions = (c) => {
    if (c === "m") 
      return [qOrgasmM];
    return [];
  };

  // P-start: pedophile, penis, porn, prick, pussy
  qPstart.transitions = (c) => {
    if (c === "p") 
      return [qPstart];        // p+
    if (c === "e") 
      return [qPEstart];       // pe... (pedophile, penis)
    if (c === "o") 
      return [qPornO];         // porn
    if (c === "r") 
      return [qPrickR];        // prick
    if (c === "u") 
      return [qPussyU];        // pussy
    return [];
  };

  // pedophile: e -> d -> o -> p -> h -> i -> l -> e
  qPEstart.transitions = (c) => {
    if (c === "e") 
      return [qPEstart];       // e+
    if (c === "d") 
      return [qPEdophileD];
    if (c === "n") 
      return [qPEnisN];        // branch to penis
    return [];
  };

  qPEdophileD.transitions = (c) => {
    if (c === "d") 
      return [qPEdophileD];
    if (c === "o") 
      return [qPEdophileO];
    return [];
  };

  qPEdophileO.transitions = (c) => {
    if (c === "o") 
      return [qPEdophileO];
    if (c === "p") 
      return [qPEdophileP];
    return [];
  };

  qPEdophileP.transitions = (c) => {
    if (c === "p") 
      return [qPEdophileP];
    if (c === "h") 
      return [qPEdophileH];
    return [];
  };

  qPEdophileH.transitions = (c) => {
    if (c === "h") 
      return [qPEdophileH];
    if (c === "i") 
      return [qPEdophileI];
    return [];
  };

  qPEdophileI.transitions = (c) => {
    if (c === "i") 
      return [qPEdophileI];
    if (c === "l") 
      return [qPEdophileL];
    return [];
  };

  qPEdophileL.transitions = (c) => {
    if (c === "l") 
      return [qPEdophileL];
    if (c === "e") 
      return [qPEdophileEE];
    return [];
  };

  qPEdophileEE.transitions = (c) => {
    if (c === "e") 
      return [qPEdophileEE];   // final e accept
    return [];
  };

  // penis: p -> e -> n -> i -> s
  qPEnisN.transitions = (c) => {
    if (c === "n") 
      return [qPEnisN];        // n+
    if (c === "i") 
      return [qPEnisI];
    return [];
  };

  qPEnisI.transitions = (c) => {
    if (c === "i") 
      return [qPEnisI];        // i+
    if (c === "s") 
      return [qPEnisS];
    return [];
  };

  qPEnisS.transitions = (c) => {
    if (c === "s") 
      return [qPEnisS];        // s+ accept
    return [];
  };

  // porn: p -> o -> r -> n
  qPornO.transitions = (c) => {
    if (c === "o") 
      return [qPornO];         // o+
    if (c === "r") 
      return [qPornR];
    return [];
  };

  qPornR.transitions = (c) => {
    if (c === "r") 
      return [qPornR];         // r+
    if (c === "n") 
      return [qPornN];
    return [];
  };

  qPornN.transitions = (c) => {
    if (c === "n") 
      return [qPornN];         // n+ accept
    return [];
  };

  // prick: p->r->i->c->k
  qPrickR.transitions = (c) => {
    if (c === "r") 
      return [qPrickR];        // r+
    if (c === "i") 
      return [qPrickI];
    return [];
  };

  qPrickI.transitions = (c) => {
    if (c === "i") 
      return [qPrickI];        // i+
    if (c === "c") 
      return [qPrickC];
    return [];
  };

  qPrickC.transitions = (c) => {
    if (c === "c") 
      return [qPrickC];        // c+
    if (c === "k") 
      return [qPrickK];
    return [];
  };

  qPrickK.transitions = (c) => {
    if (c === "k") 
      return [qPrickK];        // k+ accept
    return [];
  };

  // pussy: p->u->ss->y
  qPussyU.transitions = (c) => {
    if (c === "u") 
      return [qPussyU];        // u+
    if (c === "s") 
      return [qPussySS];
    if (c === "a") 
      return [qPussayA];       // handle misspellings
    if (c === "y") 
      return [qPussyY];
    return [];
  };

  qPussySS.transitions = (c) => {
    if (c === "s") 
      return [qPussySS];       // s+
    if (c === "y") 
      return [qPussyY];
    return [];
  };

  qPussayA.transitions = (c) => {
    if (c === "a") 
      return [qPussayA];       // accept variant 'pussay'
    return [];
  };

  qPussyY.transitions = (c) => {
    if (c === "y") 
      return [qPussyY];        // y accept
    return [];
  };

  // R-start: "rape" and "retard"
  qRstart.transitions = (c) => {
    if (c === "r") 
      return [qRstart];        // r+
    if (c === "a") 
      return [qRapeA];         // "rape"
    if (c === "e") 
      return [qRetardE];       // "retard"
    return [];
  };

  qRapeA.transitions = (c) => {
    if (c === "a") 
      return [qRapeA];         // a+
    if (c === "p") 
      return [qRapeP];
    return [];
  };

  qRapeP.transitions = (c) => {
    if (c === "p") 
      return [qRapeP];         // p+
    if (c === "e") 
      return [qRapeE];
    return [];
  };

  qRapeE.transitions = (c) => {
    if (c === "e") 
      return [qRapeE];         // e+ accept
    return [];
  };

  // "retard" chain
  qRetardE.transitions = (c) => {
    if (c === "e") 
      return [qRetardE];       // e+
    if (c === "t") 
      return [qRetardT];
    return [];
  };

  qRetardT.transitions = (c) => {
    if (c === "t") 
      return [qRetardT];       // t+
    if (c === "a") 
      return [qRetardA];
    return [];
  };

  qRetardA.transitions = (c) => {
    if (c === "a") 
      return [qRetardA];       // a+
    if (c === "r") 
      return [qRetardR];
    return [];
  };

  qRetardR.transitions = (c) => {
    if (c === "r") 
      return [qRetardR];       // r+
    if (c === "d") 
      return [qRetardD];
    return [];
  };

  qRetardD.transitions = (c) => {
    if (c === "d") 
      return [qRetardD];       // d+ accept
    return [];
  };
  
  qSstart.transitions = (c) => {
    if (c === "s") 
      return [qSstart];
    if (c === "h") 
      return [qSHstart];
    if (c === "l") 
      return [qSlutL];
    if (c === "e") 
      return [qSexE];          // "sex"
    return [];
  };

  qSexE.transitions = (c) => {
    if (c === "e") 
      return [qSexE];
    if (c === "x") 
      return [qSexX];
    return [];
  };

  qSexX.transitions = (c) => {
    if (c === "x") 
      return [qSexX];
    return [];
  };

  // SH -> branches to "shit" and "shemale"
  qSHstart.transitions = (c) => {
    if (c === "h") 
      return [qSHstart];       // allow shhh...
    if (c === "i") 
      return [qSHitI];         // shit
    if (c === "e") 
      return [qSHemaleE];      // shemale
    return [];
  };

  // "shit" chain
  qSHitI.transitions = (c) => {
    if (c === "i") 
      return [qSHitI];         // i+
    if (c === "t") 
      return [qSHitT];
    return [];
  };

  qSHitT.transitions = (c) => {
    if (c === "t") 
      return [qSHitT];         // t+ accept
    return [];
  };

  // "shemale" chain
  qSHemaleE.transitions = (c) => {
    if (c === "e") 
      return [qSHemaleE];      // e+
    if (c === "m") 
      return [qSHemaleM];
    return [];
  };

  qSHemaleM.transitions = (c) => {
    if (c === "m") 
      return [qSHemaleM];      // m+
    if (c === "a") 
      return [qSHemaleA];
    return [];
  };

  qSHemaleA.transitions = (c) => {
    if (c === "a") 
      return [qSHemaleA];      // a+
    if (c === "l") 
      return [qSHemaleL];
    return [];
  };

  qSHemaleL.transitions = (c) => {
    if (c === "l") 
      return [qSHemaleL];      // l+
    if (c === "e") 
      return [qSHemaleEE];
    return [];
  };

  qSHemaleEE.transitions = (c) => {
    if (c === "e") 
      return [qSHemaleEE];     // final accept
    return [];
  };

  qSlutL.transitions = (c) => {
    if (c === "l") 
      return [qSlutL];         // l+
    if (c === "u") 
      return [qSlutU];
    return [];
  };

  qSlutU.transitions = (c) => {
    if (c === "u") 
      return [qSlutU];         // u+
    if (c === "t") 
      return [qSlutT];
    return [];
  };

  qSlutT.transitions = (c) => {
    if (c === "t") 
      return [qSlutT];         // t+
    return [];
  };

  // T-start: titties, tits, twat
  qTstart.transitions = (c) => {
    if (c === "t") 
      return [qTstart];        // t+
    if (c === "i") 
      return [qTIstart];       // "tit..." branch
    if (c === "w") 
      return [qTwatW];         // "twat" branch
    return [];
  };

  // "tit" -> "tits"/"titties"
  qTIstart.transitions = (c) => {
    if (c === "i") 
      return [qTIstart];       // i+
    if (c === "t") 
      return [qTITstart];      // next 't'
    return [];
  };

  qTITstart.transitions = (c) => {
    if (c === "t") 
      return [qTITstart];      // t+
    if (c === "i") 
      return [qTITtiesI];      // "titties" branch
    if (c === "s") 
      return [qTITtiesS];      // "tits"
    return [];
  };

  qTITtiesI.transitions = (c) => {
    if (c === "i") 
      return [qTITtiesI];      // i+
    if (c === "e") 
      return [qTITtiesE];
    if (c === "t") 
      return [qTITtiesT];      // extra 't'
    return [];
  };

  qTITtiesT.transitions = (c) => {
    if (c === "t") 
      return [qTITtiesT];      // t+
    if (c === "i") 
      return [qTITtiesI];
    return [];
  };

  qTITtiesE.transitions = (c) => {
    if (c === "e") 
      return [qTITtiesE];
    if (c === "s") 
      return [qTITtiesS];
    return [];
  };

  qTITtiesS.transitions = (c) => {
    if (c === "s") 
      return [qTITtiesS];      // s+ (accept)
    return [];
  };

  // "twat" path
  qTwatW.transitions = (c) => {
    if (c === "w") 
      return [qTwatW];         // w+
    if (c === "a") 
      return [qTwatA];
    return [];
  };

  qTwatA.transitions = (c) => {
    if (c === "a") 
      return [qTwatA];         // a+
    if (c === "t") 
      return [qTwatT];
    return [];
  };

  qTwatT.transitions = (c) => {
    if (c === "t") 
      return [qTwatT];         // t+ accept
    return [];
  };

  // W-start: "whore" and "wank"
  qWstart.transitions = (c) => {
    if (c === "w") 
      return [qWstart];        // w+
    if (c === "h") 
      return [qWhoreH];        // "whore" branch
    if (c === "a") 
      return [qWankA];         // "wank" branch
    return [];
  };

  // whore: h -> o -> r -> e
  qWhoreH.transitions = (c) => {
    if (c === "h") 
      return [qWhoreH];        // h+
    if (c === "o") 
      return [qWhoreO];
    return [];
  };

  qWhoreO.transitions = (c) => {
    if (c === "o") 
      return [qWhoreO];        // o+
    if (c === "r") 
      return [qWhoreR];
    return [];
  };

  qWhoreR.transitions = (c) => {
    if (c === "r") 
      return [qWhoreR];        // r+
    if (c === "e") 
      return [qWhoreE];
    return [];
  };

  qWhoreE.transitions = (c) => {
    if (c === "e") 
      return [qWhoreE];        // e+ (accept)
    return [];
  };

  // wank: a -> n -> k
  qWankA.transitions = (c) => {
    if (c === "a") 
      return [qWankA];         // a+
    if (c === "n") 
      return [qWankN];
    return [];
  };

  qWankN.transitions = (c) => {
    if (c === "n") 
      return [qWankN];         // n+
    if (c === "k") 
      return [qWankK];
    return [];
  };

  qWankK.transitions = (c) => {
    if (c === "k") 
      return [qWankK];         // k+ (accept)
    return [];
  };

  return q0;
}



// ---------- NFA Simulation ----------
// Simulates an NFA over the input string
function detectProfanity(input, { log = false } = {}) {

  const startState = buildNFA();

  // Active NFA paths at the current character
  // Each path remembers:
  // - current state
  // - index where the match started
  let activePaths = [];

  const matches = [];

  // Scan input character-by-character
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];

    // Σ* behavior:
    // Start a new NFA path at every index
    activePaths.push({
      state: startState,
      start: i
    });

    const nextPaths = [];

    // Advance all active paths using the current character
    for (const path of activePaths) {
      const transitionFn = path.state.transitions;
      if (!transitionFn) 
        continue;

      const nextStates = transitionFn(ch);

      for (const nextState of nextStates) {

        // If we reached an accept state, record a match
        if (nextState.accept) {
          matches.push({
            keyword: input.slice(path.start, i + 1),
            start: path.start,
            end: i,
            acceptState: nextState.name
          });
        }

        // Keep the path alive
        nextPaths.push({
          state: nextState,
          start: path.start
        });
      }
    }

    // Move to next character
    activePaths = nextPaths;

    console.log(activePaths)
  }

  if (log) {
    console.log("matches:", matches);
  }

  return matches;
}

module.exports = {
  normalizeBasic,
  detectProfanity
};
