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

  // 4) Internal spacing normalization
  s = s.replace(/(?<=\p{L})\s+(?=\p{L})/gu, "");

  // 5) Leetspeak & symbol substitution
  const leetMap = {
    "4": "a",
    "3": "e",
    "1": "i",
    "0": "o",
    "5": "s",
    "7": "t",
    "9": "g",
    "|": "i",
    "@": "a",
    "#": "h",
    "!": "i",
    "$": "s"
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
  const qFuckK = { name: "qFuckK", accept: false  };

  // connected to Fstart looks for faggot
  const qFaggotA = { name: "qFaggotA", accept: false };
  const qFaggotG = { name: "qFaggotG", accept: false  };
  const qFaggotO = { name: "qFaggotO", accept: false  };
  const qFaggotT = { name: "qFaggotT", accept: false  };

  // for anal and arse
  const qAstart = { name: "qAstart", accept: false };

  // connected to qAstart. looks for anal
  const qAnalN = { name: "qAnalN", accept: false };
  const qAnalA2 = { name: "qAnalA", accept: false };
  const qAnalL = { name: "qAnalL", accept: false };

  // connected to qAstart. looks for arse
  const qArseR = { name: "qArseR", accept: false };
  const qArseS = { name: "qArseS", accept: false };
  const qArseE = { name: "qArseE", accept: false };

  // for bastard, beaner, bitch, blowjob, boobs
  const qBstart = { name: "qBstart", accept: false };
  
  // connected to qBstart, looks for bastard
  const qBastardA = { name: "qBastardA", accept: false };
  const qBastardS = { name: "qBastardS", accept: false };
  const qBastardT = { name: "qBastardT", accept: false };
  const qBastArdA = { name: "qBastArdA", accept: false };
  const qBastardR = { name: "qBastardR", accept: false };
  const qBastardD = { name: "qBastardD", accept: false };

  // connected to qBstart looks for beaner
  const qBeanerE = { name: "qBeanerE", accept: false };
  const qBeanerA = { name: "qBeanerA", accept: false };
  const qBeanerN = { name: "qBeanerN", accept: false };
  const qBeanErE = { name: "qBeanerE", accept: false };
  const qBeanerR = { name: "qBeanerR", accept: false };

  // connected to qBstart looks for bitch
  const qBitchI = { name: "qBitchI", accept: false };
  const qBiAOtchAO = { name: "qBiAOtchAO", accept: false };
  const qBitchT = { name: "qBitchT", accept: false };
  const qBitchC = { name: "qBitchC", accept: false };
  const qBitchH = { name: "qBitchH", accept: false };

  // connected to qBstart looks for boobs
  const qBoobsO = { name: "qBoobsO", accept: false };
  const qBoObsO = { name: "qBoObsO", accept: false };
  const qBoobsB = { name: "qBoobsB", accept: false };
  const qBoobsS = { name: "qBoobsS", accept: false };

  // connected to qBstart looks for blowjob
  const qBlowjobL = { name: "qBlowjobL", accept: false };
  const qBlowjobO = { name: "qBlowjobO", accept: false };
  const qBlowjobW = { name: "qBlowjobW", accept: false };
  const qBlowjobJ = { name: "qBlowjobJ", accept: false };
  const qBlowjObO = { name: "qBlowjObO", accept: false };
  const qBlowjobB = { name: "qBlowjobB", accept: false };
  
  // for cock, cuck, cocaine, coot, coom, cum, cunt
  const qCstart = { name: "qCstart", accept: false };
  // connected to qCstart
  const qCOstart = { name: "qCOstart", accept: false };

  // connected to qCstart
  const qCUstart = { name: "qCUstart", accept: false };


  // connected to qCOstart looks for cocaine
  const qCOcaineC = { name: "qCOcaineC", accept: false };
  const qCOcaineA = { name: "qCOcaineA", accept: false };
  const qCOcaineI = { name: "qCOcaineI", accept: false };
  const qCOcaineN = { name: "qCOcaineN", accept: false };
  const qCOcaineE = { name: "qCOcaineE", accept: false };

  // connected to qCOstart looks for coot and coom
  const qCOOstart = { name: "qCOOstart", accept: false };
  const qCOOtT = { name: "qCOOtT", accept: false };
  const qCOOmM = { name: "qCOOmM", accept: false };

  // connected to qCUstart looks for cum
  const qCumM = { name: "qCUmM", accept: false };
  
  // connected to qCUstart looks for cunt
  const qCUntN = { name: "qCUntN", accept: false };
  const qCUntT = { name: "qCUntT", accept: false };

  // connected to qCUstart looks for cuck
  const qCOUckOU = { name: "qCOUckOU", accept: false };
  const qCOUckC = { name: "qCOUckC", accept: false };
  const qCOUckK = { name: "qCOUckK", accept: false };
  
  // connected to qCstart looks for clit
  const qClitL = { name: "qClitL", accept: false };
  const qClitI = { name: "qClitI", accept: false };
  const qClitT = { name: "qClitT", accept: false };
  
  // for dick, doggystyle, douche, dyke
  const qDstart = { name: "qDstart", accept: false };

  const qDOstart = { name: "qDOstart", accept: false };

  // connect to DOstart, looks for doggystyle
  const qDOggystyleO = { name: "qDOggystyleO", accept: false };
  const qDOggystyleGG = { name: "qDOggystyleGG", accept: false };
  const qDOggystyleY = { name: "qDOggystyleY", accept: false };
  const qDOggystyleS = { name: "qDOggystyleS", accept: false };
  const qDOggystyleT = { name: "qDOggystyleT", accept: false };
  const qDOggystyleYY = { name: "qDOggystyleYY", accept: false };
  const qDOggystyleL = { name: "qDOggystyleL", accept: false };
  const qDOggystyleE = { name: "qDOggystyleE", accept: false };

  // connect to DOstart, looks for douche
  const qDOucheU = { name: "qDOucheU", accept: false };
  const qDOucheC = { name: "qDOucheC", accept: false };
  const qDOucheH = { name: "qDOucheH", accept: false };
  const qDOucheE = { name: "qDOucheE", accept: false };

  // connect to Dstart, looks for dick
  const qDickI = { name: "qDickI", accept: false };
  const qDickC = { name: "qDickC", accept: false };
  const qDickK = { name: "qDickK", accept: false };

  // connect to Dstart, looks for dyke
  const qDykeY = { name: "qDykeK", accept: false };
  const qDykeK = { name: "qDykeY", accept: false };
  const qDykeE = { name: "qDykeE", accept: false };

  
  // looks for handjob, hoe, hooker, hitler
  const qHstart = { name: "qHstart", accept: false };

  // connected to qHstart l
  const qHOstart = { name: "qHOstart", accept: false };

  // connected to qHOstart looks for hoe
  const qHOeE = { name: "qHoeE", accept: false };

  // connected to qHOstart looks for hooker
  const qHOokerO = { name: "qHookerO", accept: false };
  const qHOokerK = { name: "qHookerK", accept: false };
  const qHOokerE = { name: "qHookerE", accept: false };
  const qHOokerR = { name: "qHookerR", accept: false };

  // connected to qHstart looks for handJob
  const qHandjobA = { name: "qHandjobA", accept: false };
  const qHandjobN = { name: "qHandjobN", accept: false };
  const qHandjobD = { name: "qHandjobD", accept: false };
  const qHandjobJ = { name: "qHandjobJ", accept: false };
  const qHandjobO = { name: "qHandjobO", accept: false };
  const qHandjobB = { name: "qHandjobB", accept: false };

  // connected to qHstart looks for hitler
  const qHitlerI = { name: "qHitlerI", accept: false };
  const qHitlerT = { name: "qHitlerT", accept: false };
  const qHitlerL = { name: "qHitlerL", accept: false };
  const qHitlerE = { name: "qHitlerE", accept: false };
  const qHitlerR = { name: "qHitlerR", accept: false };

  // for jizz
  const qJstart = { name: "qJstart", accept: false };

  // connected to Jstart, looks for jizz
  const qJizzI = { name: "qJizz", accept: false };
  const qJizzZ= { name: "qJizz", accept: false };
  
  // for kike
  const qKstart = { name: "qKstart", accept: false };

  // connected to Kstart, looks for kike
  const qKikeI = { name: "qKikeI", accept: false };
  const qKikeK = { name: "qKikeK", accept: false };
  const qKikeE = { name: "qKikeE", accept: false };

  // for ladyboy
  const qLstart = { name: "qLstart", accept: false };

  // connected to Lstart, looks for ladyboy
  const qLadyboyA = { name: "qLadyboyA", accept: false };
  const qLadyboyD = { name: "qLadyboyD", accept: false };
  const qLadyboyY = { name: "qLadyboyY", accept: false };
  const qLadyboyB = { name: "qLadyboyB", accept: false };
  const qLadyboyO = { name: "qLadyboyO", accept: false };
  const qLadyboyYY = { name: "qLadyboyY", accept: false };


  // Start for words starting with M
  const qMstart = { name: "qMstart", accept: false };

  // connected to qMstart looks for marijuana
  const qMarijuanaA = { name: "qMarijuanaA", accept: false };
  const qMarijuanaR = { name: "qMarijuanaR", accept: false };
  const qMarijuanaI = { name: "qMarijuanaI", accept: false };
  const qMarijuanaJ = { name: "qMarijuanaJ", accept: false };
  const qMarijuanaU = { name: "qMarijuanaU", accept: false };
  const qMarijuAnaA = { name: "qMarijuAnaA", accept: false };
  const qMarijuanaN = { name: "qMarijuanaN", accept: false };
  const qMarijuanAA = { name: "qMarijuanAA", accept: false };
  
  // Start for words starting with N
  const qNstart = { name: "qNstart", accept: false };
  
  // connected to qNstart looks for negro
  const qNegroE = { name: "qNegroE", accept: false };
  const qNegroG = { name: "qNegroG", accept: false };
  const qNegroR = { name: "qNegroR", accept: false };
  const qNegroO = { name: "qNegroO", accept: false };
  
  // connected to qNstart looks for nigga and nigger
  const qNiggerI = { name: "qNiggerI", accept: false };
  const qNiggerG = { name: "qNiggerG", accept: false };
  const qNigGerG = { name: "qNigGerG", accept: false };
  
  //for nigga
  const qNiggaA = { name: "qNiggaA", accept: false };
  
  //for nigger
  const qNiggerE = { name: "qNiggerE", accept: false };
  const qNiggerR = { name: "qNiggerR", accept: false };

  // for Nazi
  const qNaziA = { name: "qNaziA", accept: false };
  const qNaziZ = { name: "qNaziZ", accept: false };
  const qNaziI = { name: "qNaziI", accept: false };

  // connected to qNstart looks for nude
  const qNudeU = { name: "qNudeU", accept: false };
  const qNudeD = { name: "qNudeD", accept: false };
  const qNudeE = { name: "qNudeE", accept: false };
  

  // for orgasm
  const qOstart = { name: "qOstart", accept: false };

  // connected to qOstart looks for orgasm
  const qOrgasmR = { name: "qOrgasmR", accept: false };
  const qOrgasmG = { name: "qOrgasmG", accept: false };
  const qOrgasmA = { name: "qOrgasmA", accept: false };
  const qOrgasmS = { name: "qOrgasmS", accept: false };
  const qOrgasmM = { name: "qOrgasmM", accept: false };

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
  const qPEdophileEE = { name: "qPEdophileEE", accept: false };

  const qPEnisN = { name: "qPEnisN", accept: false };
  const qPEnisI = { name: "qPEnisI", accept: false };
  const qPEnisS = { name: "qPEnisS", accept: false };

  // connected to Pstart
  const qPornO = { name: "qPornO", accept: false };
  const qPornR = { name: "qPornR", accept: false };
  const qPornN = { name: "qPornN", accept: false };

  const qPrickR = { name: "qPrickR", accept: false };
  const qPrickI = { name: "qPrickI", accept: false };
  const qPrickC = { name: "qPrickC", accept: false };
  const qPrickK = { name: "qPrickK", accept: false };

  const qPussyU = { name: "qPussyU", accept: false };
  const qPussyS = { name: "qPussyS", accept: false };
  const qPusSyS = { name: "qPusSyS", accept: false };
  const qPussayA = { name: "qPussyA", accept: false };
  const qPussyY = { name: "qPussyY", accept: false };

  // for rape, retard

  const qRstart = { name: "qRstart", accept: false };

  // connected to Rstart
  const qRapeA = { name: "qRapeA", accept: false };
  const qRapeP = { name: "qRapeP", accept: false };
  const qRapeE = { name: "qRapeE", accept: false };

  // connected to Rstart
  const qRetardE = { name: "qRetardE", accept: false };
  const qRetardT = { name: "qRetardT", accept: false };
  const qRetardA = { name: "qRetardA", accept: false };
  const qRetardR = { name: "qRetardR", accept: false };
  const qRetardD = { name: "qRetardD", accept: false };

  // Start for words starting with S
  const qSstart = { name: "qSstart", accept: false };

  // connected to qSstart looks for shit
  const qSHstart = { name: "qSHstart", accept: false };
  const qSHitI = { name: "qSHitI", accept: false };
  const qSHitT = { name: "qSHitT", accept: false };
  
  const qSHemaleE = { name: "qSHemaleE", accept: false };
  const qSHemaleM = { name: "qSHemaleM", accept: false };
  const qSHemaleA = { name: "qSHemaleA", accept: false };
  const qSHemaleL = { name: "qSHemaleL", accept: false };
  const qSHemaleEE = { name: "qSHemaleEE", accept: false };

  // connected to qSstart looks for slut
  const qSlutL = { name: "qSlutL", accept: false };
  const qSlutU = { name: "qSlutU", accept: false };
  const qSlutT = { name: "qSlutT", accept: false };

  // connected to qSstart looks for sex
  const qSexE = { name: "qSexE", accept: false };
  const qSexX = { name: "qSexX", accept: false };

  // connected to qSstart looks for scrotum
  const qScrotumC = { name: "qScrotumC", accept: false };
  const qScrotumR = { name: "qScrotumR", accept: false };
  const qScrotumO = { name: "qScrotumO", accept: false };
  const qScrotumT = { name: "qScrotumT", accept: false };
  const qScrotumU = { name: "qScrotumU", accept: false };
  const qScrotumM = { name: "qScrotumM", accept: false };

  // connected to qSstart looks for spastic
  const qSpasticP = { name: "qSpasticP", accept: false };
  const qSpasticA = { name: "qSpasticA", accept: false };
  const qSpasticS = { name: "qSpasticS", accept: false };
  const qSpasticT = { name: "qSpasticT", accept: false };
  const qSpasticI = { name: "qSpasticI", accept: false };
  const qSpasticC = { name: "qSpasticC", accept: false };
  

  // for titties, tits 
  const qTstart = { name: "qTstart", accept: false };

  // connected to Tstart
  const qTittiesI = { name: "qTittiesI", accept: false };
  const qTittiesT = { name: "qTittiesT", accept: false };
  const qTitTiesT = { name: "qTitTiesT", accept: false };
  const qTittIesI = { name: "qTittIesI", accept: false };
  const qTittiesE = { name: "qTittiesE", accept: false };
  const qTittiesS = { name: "qTittiesS", accept: false };

  // connected to Tstart
  const qTwatW = { name: "qTwatW", accept: false };
  const qTwatA = { name: "qTwatA", accept: false };
  const qTwatT = { name: "qTwatT", accept: false };

  //for wank and whore

  const qWstart = { name: "qWstart", accept: false };

  // connected to Wstart
  const qWhoreH = { name: "qWhoreH", accept: false };
  const qWhoreO = { name: "qWhoreO", accept: false };
  const qWhoreR = { name: "qWhoreR", accept: false };
  const qWhoreE = { name: "qWhoreE", accept: false };

  // connected to Wstart
  const qWankA = { name: "qWankA", accept: false };
  const qWankN = { name: "qWankN", accept: false };
  const qWankK = { name: "qWankK", accept: false };

  const qFinalState = { name: "qFinalState", accept: true };


  // ---------- Transitions ----------
  // Σ* start state: always loops to itself, and branches when a char could start a bad word
  q0.transitions = (c) => {
    const next = [q0]; // Σ* : consume ANY char and stay in q0

    switch (c) {
      case "f": 
        next.push(qFstart); 
        break;
      case "a": 
        next.push(qAstart); 
        break;
      case "c": 
        next.push(qCstart); 
        break;
      case "b": 
        next.push(qBstart); 
        break;
      case "s": 
        next.push(qSstart); 
        break;
      case "n": 
        next.push(qNstart); 
        break;
      case "w": 
        next.push(qWstart); 
        break;
      case "t": 
        next.push(qTstart); 
        break;
      case "r": 
        next.push(qRstart); 
        break;
      case "p": 
        next.push(qPstart); 
        break;
      case "l": 
        next.push(qLstart); 
        break;
      case "k": 
        next.push(qKstart); 
        break;
      case "j": 
        next.push(qJstart); 
        break;
      case "h": 
        next.push(qHstart); 
        break;
      case "d": 
        next.push(qDstart); 
        break;
      case "m": 
        next.push(qMstart); 
        break;
      case "o": 
        next.push(qOstart); 
        break;
      default: 
        break; // still returns [q0]
    }

    return next;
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
      return [qAnalL, qFinalState];
    return [];
  };

  qAnalL.transitions = (c) => {
    if (c === "l") 
      return [qAnalL, qFinalState];         // l+
    return [qFinalState];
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
      return [qArseE, qFinalState];
    return [];
  };

  qArseE.transitions = (c) => {
    if (c === "e")
      return [qArseE, qFinalState];
    return [qFinalState];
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
    if (c === "t") 
      return [qBitchT];      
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
      return [qBoobsS, qFinalState];    
    return [];
  };

  qBoobsS.transitions = (c) => {
    if (c === "s") 
      return [qBoobsS, qFinalState];
    return [qFinalState];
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
      return [qBlowjobB, qFinalState];
    return [];
  };

  qBlowjobB.transitions = (c) => {
    if (c === "b") 
      return [qBlowjobB, qFinalState];
    return [qFinalState];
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
      return [qBastardT];
    return [];
  };

  qBastardT.transitions = (c) => {
    if (c === "t") 
      return [qBastardT];
    if (c === "a") 
      return [qBastArdA];
    return [];
  };

  qBastArdA.transitions = (c) => {
    if (c === "a") 
      return [qBastArdA];
    if (c === "r") 
      return [qBastardR];
    return [];
  };

  qBastardR.transitions = (c) => {
    if (c === "r") 
      return [qBastardR];
    if (c === "d") 
      return [qBastardD, qFinalState];
    return [];
  };

  qBastardD.transitions = (c) => {
    if (c === "d") 
      return [qBastardD, qFinalState];
    return [qFinalState];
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
      return [qBeanerR, qFinalState];
    return [];
  };

  qBeanerR.transitions = (c) => {
    if (c === "r") 
      return [qBeanerR, qFinalState];
    return [qFinalState];
  };

  qBitchI.transitions = (c) => {
    if (c === "i") 
      return [qBitchI];
    if (c === "a" || c === "o") 
      return [qBiAOtchAO];
    if (c === "t") 
      return [qBitchT];
    return [];
  };

  qBiAOtchAO.transitions = (c) => {
    if (c === "a" || c === "o") 
      return [qBiAOtchAO];
    if (c === "t") 
      return [qBitchT];
    return [];
  };

  qBitchT.transitions = (c) => {
    if (c === "t") 
      return [qBitchT];
    if (c === "c" || c === "s") 
      return [qBitchC];
    return [];
  };

  qBitchC.transitions = (c) => {
    if (c === "c" || c === "s") 
      return [qBitchC];
    if (c === "h") 
      return [qBitchH, qFinalState];
    return [];
  };

  qBitchH.transitions = (c) => {
    if (c === "h") 
      return [qBitchH, qFinalState];
    return [qFinalState];
  };

  qCstart.transitions = (c) => {
    if (c === "c") 
      return [qCstart];        // c+
    if (c === "o") 
      return [qCOstart, qCOUckOU];
    if (c === "u") 
      return [qCUstart, qCOUckOU];
    if (c === "l") 
      return [qClitL];         // clit
    return [];
  };

  qCOstart.transitions = (c) => {
    if (c === "o") 
      return [qCOOstart, qCOstart, qCOUckOU];       // o+   
    if (c === "u") 
      return [qCOUckOU];       // o+   
    if (c === "c") 
      return [qCOcaineC]; // branch to both paths
    
    return [];
  };

  qCOUckOU.transitions = (c) => {
    if (c === "o" || c === "u") 
      return [qCOUckOU];
    if (c === "c") 
      return [qCOUckC];
    
    return [];
  };

  qCOUckC.transitions = (c) => {;
    if (c === "c") 
      return [qCOUckC];
    if (c === "k") 
      return [qCOUckK, qFinalState];
    return [];
  };

  qCOUckK.transitions = (c) => {;
    if (c === "k") 
      return [qCOUckK, qFinalState];
    return [qFinalState];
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
      return [qCOcaineE, qFinalState];
    return [];
  };

  qCOcaineE.transitions = (c) => {
    if (c === "e") 
      return [qCOcaineE, qFinalState];
    return [qFinalState];
  };

  // coot/coom
  qCOOstart.transitions = (c) => {
    if (c === "o") 
      return [qCOOstart];      // o+
    if (c === "t") 
      return [qCOOtT, qFinalState];
    if (c === "m") 
      return [qCOOmM, qFinalState];
    return [];
  };

  qCOOtT.transitions = (c) => {
    if (c === "t") 
      return [qCOOtT, qFinalState];
    return [qFinalState];
  };

  qCOOmM.transitions = (c) => {
    if (c === "m") 
      return [qCOOmM, qFinalState];
    return [qFinalState];
  };

  // cum/cunt/cock
  qCUstart.transitions = (c) => {
    if (c === "u") 
      return [qCUstart];
    if (c === "m") 
      return [qCumM, qFinalState];
    if (c === "n") 
      return [qCUntN];
    return [];
  };

  // cum
  qCumM.transitions = (c) => {
    if (c === "m") 
      return [qCumM, qFinalState];
    return [qFinalState];
  };

  // cunt
  qCUntN.transitions = (c) => {
    if (c === "n") 
      return [qCUntN];
    if (c === "t") 
      return [qCUntT, qFinalState];
    return [];
  };

  qCUntT.transitions = (c) => {
    if (c === "t") 
      return [qCUntT, qFinalState];
    return [qFinalState];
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
      return [qClitT, qFinalState];
    return [];
  };

  qClitT.transitions = (c) => {
    if (c === "t") 
      return [qClitT, qFinalState];
    return [qFinalState];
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
      return [qDOggystyleE, qFinalState];
    return [];
  };

  qDOggystyleE.transitions = (c) => {
    if (c === "e") 
      return [qDOggystyleE, qFinalState];   // accept
    return [qFinalState];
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
      return [qDOucheE, qFinalState];
    return [];
  };

  qDOucheE.transitions = (c) => {
    if (c === "e") 
      return [qDOucheE, qFinalState];       // accept
    return [qFinalState];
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
      return [qDickK, qFinalState];
    return [];
  };

  qDickK.transitions = (c) => {
    if (c === "k") 
      return [qDickK, qFinalState];         // accept
    return [qFinalState];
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
      return [qDykeE, qFinalState];
    return [];
  };

  qDykeE.transitions = (c) => {
    if (c === "e") 
      return [qDykeE, qFinalState];         // accept
    return [qFinalState];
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
      return [qFuckK, qFinalState];
    return [];
  };

  // (u|v|o|x|a)*
  qFuckU.transitions = (c) => {
    if (c === "u" || c === "v" || c === "o" || c === "x" || c === "a") 
      return [qFuckU];
    if (c === "c") 
      return [qFuckC];
    if (c === "k") 
      return [qFuckK, qFinalState];
    return [];
  };

  // c*
  qFuckC.transitions = (c) => {
    if (c === "c") 
      return [qFuckC];
    if (c === "k") 
      return [qFuckK, qFinalState];
    return [];
  };

  // final k / suffix handling (accept)
  qFuckK.transitions = (c) => {
    if (c === "k") 
      return [qFuckK, qFinalState]; 
    return [qFinalState];
  };

  // faggot chain
  qFaggotA.transitions = (c) => {
    if (c === "a") 
      return [qFaggotA]; 
    if (c === "g") 
      return [qFaggotG, qFinalState];
    return [];
  };

  qFaggotG.transitions = (c) => {
    if (c === "g") 
      return [qFaggotG, qFinalState]; 
    if (c === "o") 
      return [qFaggotO, qFinalState];
    if (c === "t") 
      return [qFaggotT, qFinalState];
    return [];
  };

  qFaggotO.transitions = (c) => {
    if (c === "o") 
      return [qFaggotO, qFinalState]; 
    if (c === "t") 
      return [qFaggotT, qFinalState];
    return [];
  };

  qFaggotT.transitions = (c) => {
    if (c === "t") 
      return [qFaggotT, qFinalState];
    return [qFinalState];
  };

  // ---------- H-start: hoe, hooker, handjob, hitler ----------
  qHstart.transitions = (c) => {
    if (c === "h") 
      return [qHstart];
    if (c === "o") 
      return [qHOstart]; // branches to both paths
    if (c === "a") 
      return [qHandjobA];
    if (c === "i") 
      return [qHitlerI];
    return [];
  };

  qHOstart.transitions = (c) => {
    if (c === "o") 
      return [qHOstart, qHOokerO];
    if (c === "e") 
      return [qHOeE, qFinalState];
    return [];
  };


  // hoe
  qHOeE.transitions = (c) => {
    if (c === "e") 
      return [qHOeE, qFinalState];
    return [qFinalState];
  };

  // hooker
  qHOokerO.transitions = (c) => {
    if (c === "o") 
      return [qHOokerO];
    if (c === "k") 
      return [qHOokerK];
    return [];
  };

  qHOokerK.transitions = (c) => {
    if (c === "k") 
      return [qHOokerK];
    if (c === "e") 
      return [qHOokerE];
    return [];
  };

  qHOokerE.transitions = (c) => {
    if (c === "e") 
      return [qHOokerE];
    if (c === "r") 
      return [qHOokerR, qFinalState];
    return [];
  };

  qHOokerR.transitions = (c) => {
    if (c === "r") 
      return [qHOokerR, qFinalState];
    return [qFinalState];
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
      return [qHandjobB, qFinalState];
    return [];
  };

  qHandjobB.transitions = (c) => {
    if (c === "b") 
      return [qHandjobB, qFinalState];
    return [qFinalState];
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
      return [qHitlerR, qFinalState];
    return [];
  };

  qHitlerR.transitions = (c) => {
    if (c === "r") 
      return [qHitlerR, qFinalState];
    return [qFinalState];
  };

    // Jizz: j->i->zz
  qJstart.transitions = (c) => {
    if (c === "j") 
      return [qJstart];
    if (c === "i") 
      return [qJizzI];
    return [];
  };

  qJizzI.transitions = (c) => {
    if (c === "i") 
      return [qJizzI];
    if (c === "z") 
      return [qJizzZ, qFinalState];
    return [];
  };

  qJizzZ.transitions = (c) => {
    if (c === "z") 
      return [qJizzZ, qFinalState];              // z+ accept
    return [qFinalState];
  };

  // Kike: k->i->k->e
  qKstart.transitions = (c) => {
    let next = [];
    if (c === "k") 
      next.push(qKstart);           // k+
    if (c === "i") 
      next.push(qKikeI);
    return next;
  };
  qKikeI.transitions = (c) => {
    let next = [];
    if (c === "i") 
      next.push(qKikeI);
    if (c === "k") 
      next.push(qKikeK);
    return next;
  };
  qKikeK.transitions = (c) => {
    let next = [];
    if (c === "k") 
      next.push(qKikeK);
    if (c === "e") 
      next.push(qKikeE, qFinalState);
    return next;
  };
  qKikeE.transitions = (c) => {
    if (c === "e") 
      return [qKikeE, qFinalState];         // accept
    return [qFinalState];
  };

  // Ladyboy: l->a->d->y->b->o->y
  qLstart.transitions = (c) => {
    let next = [];
    if (c === "l") 
      next.push(qLstart);      // l+
    if (c === "a") 
      next.push(qLadyboyA);
    return next;
  };
  qLadyboyA.transitions = (c) => {
    let next = [];
    if (c === "a") 
      next.push(qLadyboyA);
    if (c === "d") 
      next.push(qLadyboyD);
    return next;
  };
  qLadyboyD.transitions = (c) => {
    let next = [];
    if (c === "d") 
      next.push(qLadyboyD);
    if (c === "y") 
      next.push(qLadyboyY);
    return next;
  };
  qLadyboyY.transitions = (c) => {
    let next = [];
    if (c === "y") 
      next.push(qLadyboyY);
    if (c === "b") 
      next.push(qLadyboyB);
    return next;
  };
  qLadyboyB.transitions = (c) => {
    let next = [];
    if (c === "b") 
      next.push(qLadyboyB);
    if (c === "o") 
      next.push(qLadyboyO);
    return next;
  };
  qLadyboyO.transitions = (c) => {
    let next = [];
    if (c === "o") 
      next.push(qLadyboyO);
    if (c === "y") 
      next.push(qLadyboyYY, qFinalState);
    return next;
  };
  qLadyboyYY.transitions = (c) => {
    if (c === "y") 
      return [qLadyboyYY, qFinalState];     // final y accept
    return [qFinalState];
  };


  // ---------- M-path: marijuana & meth ----------
  qMstart.transitions = (c) => {
    if (c === "m") 
      return [qMstart];        // m+
    if (c === "a") 
      return [qMarijuanaA];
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
      return [qMarijuAnaA];
    return [];
  };

  qMarijuAnaA.transitions = (c) => {
    if (c === "a") 
      return [qMarijuAnaA];
    if (c === "n") 
      return [qMarijuanaN];
    return [];
  };

  qMarijuanaN.transitions = (c) => {
    if (c === "n") 
      return [qMarijuanaN];
    if (c === "a") 
      return [qMarijuanAA, qFinalState];
    return [];
  };

  qMarijuanAA.transitions = (c) => {
    if (c === "a") 
      return [qMarijuanAA, qFinalState];  // accept
    return [qFinalState];
  };

  qNstart.transitions = (c) => {
    if (c === "n") 
      return [qNstart];
    if (c === "a") 
      return [qNaziA];
    if (c === "e") 
      return [qNegroE];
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
      return [qNudeE, qFinalState];
    return [];
  };

  qNudeE.transitions = (c) => {
    if (c === "e") 
      return [qNudeE, qFinalState];
    return [qFinalState];
  };

  qNegroE.transitions = (c) => {
    if (c === "e") 
      return [qNegroE];        // r+
    if (c === "g") 
      return [qNegroG];
    return [];
  };

  qNegroG.transitions = (c) => {
    if (c === "g") 
      return [qNegroG];        // r+
    if (c === "r") 
      return [qNegroR];
    return [];
  };

  qNegroR.transitions = (c) => {
    if (c === "r") 
      return [qNegroR];        // r+
    if (c === "o") 
      return [qNegroO, qFinalState];
    return [];
  };

  qNegroO.transitions = (c) => {
    if (c === "o") 
      return [qNegroO, qFinalState];        // o+
    return [qFinalState];
  };

  qNiggerI.transitions = (c) => {
    if (c === "i") 
      return [qNiggerI];       // i+
    if (c === "g") 
      return [qNiggerG];
    return [];
  };

  qNiggerG.transitions = (c) => {
    if (c === "g") 
      return [qNigGerG];      // g
    return [];
  };

  qNigGerG.transitions = (c) => {
    if (c === "g") 
      return [qNigGerG];      // g+
    if (c === "a") 
      return [qNiggaA, qFinalState];        // nigga
    if (c === "e") 
      return [qNiggerE];       // nigger
    return [];
  };
  

  qNiggaA.transitions = (c) => {
    if (c === "a") 
      return [qNiggaA, qFinalState];        // a+
    return [qFinalState];
  };

  qNiggerE.transitions = (c) => {
    if (c === "e") 
      return [qNiggerE];       // e+
    if (c === "r") 
      return [qNiggerR, qFinalState];
    return [];
  };

  qNiggerR.transitions = (c) => {
    if (c === "r") 
      return [qNiggerR, qFinalState];        // r+
    return [qFinalState];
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
      return [qNaziI, qFinalState];
    return [];
  };

  qNaziI.transitions = (c) => {
    if (c === "i") 
      return [qNaziI, qFinalState];         // i+ (accept)
    return [qFinalState];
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
      return [qOrgasmM, qFinalState];
    return [];
  };

  qOrgasmM.transitions = (c) => {
    if (c === "m") 
      return [qOrgasmM, qFinalState];
    return [qFinalState];
  };

  // P-start: pedophile, penis, porn, prick, pussy
  qPstart.transitions = (c) => {
    if (c === "p") 
      return [qPstart];        // p+
    if (c === "e") 
      return [qPEstart];       // pe... (pedophile, penis)
    if (c === "o") 
      return [qPornO, qPussyU];         // porn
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
      return [qPEdophileEE, qFinalState];
    return [];
  };

  qPEdophileEE.transitions = (c) => {
    if (c === "e") 
      return [qPEdophileEE, qFinalState];   // final e accept
    return [qFinalState];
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
    if (c === "s" || c === "z") 
      return [qPEnisS, qFinalState];
    return [];
  };

  qPEnisS.transitions = (c) => {
    if (c === "s" || c === "z") 
      return [qPEnisS, qFinalState];        // s+ accept
    return [qFinalState];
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
      return [qPornN, qFinalState];
    return [];
  };

  qPornN.transitions = (c) => {
    if (c === "n") 
      return [qPornN, qFinalState];         // n+ accept
    return [qFinalState];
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
      return [qPrickK, qFinalState];
    return [];
  };

  qPrickK.transitions = (c) => {
    if (c === "k") 
      return [qPrickK, qFinalState];        // k+ accept
    return [qFinalState];
  };

  // pussy: p->u->ss->y
  qPussyU.transitions = (c) => {
    if (c === "u" || c === "o") 
      return [qPussyU];        // u+
    if (c === "s") 
      return [qPussyS];
    return [];
  };

  qPussyS.transitions = (c) => {
    if (c === "s") 
      return [qPusSyS];       // s
    return [];
  };

  qPusSyS.transitions = (c) => {
    if (c === "s") 
      return [qPusSyS];       // s+
    if (c === "y") 
      return [qPussyY, qFinalState];
    if (c === "a") 
      return [qPussayA];
    return [];
  };

  qPussayA.transitions = (c) => {
    if (c === "a") 
      return [qPussayA];       // accept variant 'pussay'
    if (c === "y") 
      return [qPussyY, qFinalState];       
    return [];
  };

  qPussyY.transitions = (c) => {
    if (c === "y") 
      return [qPussyY, qFinalState];        // y accept
    return [qFinalState];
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
      return [qRapeE, qFinalState];
    return [];
  };

  qRapeE.transitions = (c) => {
    if (c === "e") 
      return [qRapeE, qFinalState];         // e+ accept
    return [qFinalState];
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
      return [qRetardD, qFinalState];
    return [];
  };

  qRetardD.transitions = (c) => {
    if (c === "d") 
      return [qRetardD, qFinalState];       // d+ accept
    return [qFinalState];
  };
  
  qSstart.transitions = (c) => {
    if (c === "s") 
      return [qSstart];
    if (c === "h") 
      return [qSHstart];
    if (c === "l") 
      return [qSlutL];
    if (c === "c") 
      return [qScrotumC];
    if (c === "p") 
      return [qSpasticP];
    if (c === "e") 
      return [qSexE];          // "sex"
    return [];
  };

  qSexE.transitions = (c) => {
    if (c === "e") 
      return [qSexE];
    if (c === "x") 
      return [qSexX, qFinalState];
    return [];
  };

  qSexX.transitions = (c) => {
    if (c === "x") 
      return [qSexX, qFinalState];
    return [qFinalState];
  };

  // SH -> branches to "shit" and "shemale"
  qSHstart.transitions = (c) => {
    if (c === "h") 
      return [qSHstart];       // allow shhh...
    if (c === "e") 
      return [qSHemaleE, qSHitI];      // shemale
    if (c === "i" || c === "a") 
      return [qSHitI];         // shit
    return [];
  };

  // "shit" chain
  qSHitI.transitions = (c) => {
    if (c === "i" || c === "e" || c === "a") 
      return [qSHitI];         // i+
    if (c === "t") 
      return [qSHitT, qFinalState];
    return [];
  };

  qSHitT.transitions = (c) => {
    if (c === "t") 
      return [qSHitT, qFinalState];         // t+ accept
    return [qFinalState];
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
      return [qSHemaleEE, qFinalState];
    return [];
  };

  qSHemaleEE.transitions = (c) => {
    if (c === "e") 
      return [qSHemaleEE, qFinalState];     // final accept
    return [qFinalState];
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
      return [qSlutT, qFinalState];
    return [];
  };

  qSlutT.transitions = (c) => {
    if (c === "t") 
      return [qSlutT, qFinalState];         // t+
    return [qFinalState];
  };

  
  // scrotum: s -> c -> r -> o -> t -> u -> m
  qScrotumC.transitions = (c) => {
    if (c === "c") 
      return [qScrotumC];
    if (c === "r") 
      return [qScrotumR];
    return [];
  };

  qScrotumR.transitions = (c) => {
    if (c === "r") 
      return [qScrotumR];
    if (c === "o") 
      return [qScrotumO];
    return [];
  };

  qScrotumO.transitions = (c) => {
    if (c === "o") 
      return [qScrotumO];
    if (c === "t") 
      return [qScrotumT];
    return [];
  };

  qScrotumT.transitions = (c) => {
    if (c === "t") 
      return [qScrotumT];
    if (c === "u") 
      return [qScrotumU];
    return [];
  };

  qScrotumU.transitions = (c) => {
    if (c === "u") 
      return [qScrotumU];
    if (c === "m") 
      return [qScrotumM, qFinalState];
    return [];
  };

  qScrotumM.transitions = (c) => {
    if (c === "m") 
      return [qScrotumM, qFinalState];       // accept
    return [qFinalState];
  };

  // spastic: s -> p -> a -> s -> t -> i -> c
  qSpasticP.transitions = (c) => {
    if (c === "p") 
      return [qSpasticP];
    if (c === "a") 
      return [qSpasticA];
    return [];
  };

  qSpasticA.transitions = (c) => {
    if (c === "a") 
      return [qSpasticA];
    if (c === "s") 
      return [qSpasticS];
    return [];
  };

  qSpasticS.transitions = (c) => {
    if (c === "s") 
      return [qSpasticS];
    if (c === "t") 
      return [qSpasticT];
    return [];
  };

  qSpasticT.transitions = (c) => {
    if (c === "t") 
      return [qSpasticT];
    if (c === "i") 
      return [qSpasticI];
    return [];
  };

  qSpasticI.transitions = (c) => {
    if (c === "i") 
      return [qSpasticI];
    if (c === "c") 
      return [qSpasticC, qFinalState];
    return [];
  };

  qSpasticC.transitions = (c) => {
    if (c === "c") 
      return [qSpasticC, qFinalState];       // accept
    return [qFinalState];
  };

  // T-start: titties, tits, twat
  qTstart.transitions = (c) => {
    if (c === "t") 
      return [qTstart];        // t+
    if (c === "i") 
      return [qTittiesI];       // "tit..." branch
    if (c === "w") 
      return [qTwatW];         // "twat" branch
    return [];
  };

  // "tit" -> "tits"/"titties"
  qTittiesI.transitions = (c) => {
    if (c === "i") 
      return [qTittiesI];       // i+
    if (c === "t") 
      return [qTittiesT];      // next 't'
    return [];
  };

  qTittiesT.transitions = (c) => {
    if (c === "t") 
      return [qTitTiesT];      // t+
    if (c === "s") 
      return [qTittiesS];      // t+
    return [];
  };

  qTitTiesT.transitions = (c) => {
    if (c === "t") 
      return [qTitTiesT];      // t+
    if (c === "i") 
      return [qTittIesI];      // "titties" branch
    return [];
  };

  qTittIesI.transitions = (c) => {
    if (c === "i") 
      return [qTittIesI];      // i+
    if (c === "e") 
      return [qTittiesE];
    return [];
  };

  qTittiesE.transitions = (c) => {
    if (c === "e") 
      return [qTittiesE];
    if (c === "s") 
      return [qTittiesS, qFinalState];
    return [];
  };

  qTittiesS.transitions = (c) => {
    if (c === "s") 
      return [qTittiesS, qFinalState];      // s+ (accept)
    return [qFinalState];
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
      return [qTwatT, qFinalState];
    return [];
  };

  qTwatT.transitions = (c) => {
    if (c === "t") 
      return [qTwatT, qFinalState];         // t+ accept
    return [qFinalState];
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
      return [qWhoreE, qFinalState];
    return [];
  };

  qWhoreE.transitions = (c) => {
    if (c === "e") 
      return [qWhoreE, qFinalState];        // e+ (accept)
    return [qFinalState];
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
      return [qWankK, qFinalState];
    return [];
  };

  qWankK.transitions = (c) => {
    if (c === "k") 
      return [qWankK, qFinalState];         // k+ (accept)
    return [qFinalState];
  };

  qFinalState.transitions = (c) => {
    return [qFinalState];
  };

  return q0;
}



// NFA Simulation
function detectProfanity(input, { log = false, trace = false } = {}) {

  // Build the NFA graph and get the start state (q0)
  const startState = buildNFA();

  // Active NFA paths (still a list because NFA can branch)
  // Each path tracks:

  let activePaths = [{ state: startState, start: 0 }];

  // Stores all detected matches
  const matches = [];

  if (trace) {
    console.log("\nNFA START");
    console.log(`Input: "${input}"`);
  }

  // Process input character-by-character
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]; // current character
    console.log(" Index: ", i);

    // Keep next generation of paths here
    const nextPaths = [];

    // Advance every active path on the current character
    for (const path of activePaths) {
      const transitionFn = path.state.transitions; // transition function for this state

      if (!transitionFn) 
        continue;                                  // if no transitions, this path dies

      const nextStates = transitionFn(ch);         // compute next states for this char

      // For every possible next state, create the next path
      for (const nextState of nextStates) {

        // Update start index correctly:
        // - If we loop in q0 (Σ* scanning), the "start" moves forward to i+1
        // - If we branch to a different state (begin matching a word), start stays where it began
        let nextStart;
        if (nextState === startState) {
          nextStart = i + 1;
        } else {
          nextStart = path.start;
        }

        if (trace) {
          console.log(`  ${path.state.name} --'${ch}'--> ${nextState.name}  (start=${nextStart})`);
        }

        // If we reached an accept state, record the match
        if (nextState.accept) {
          const word = input.slice(nextStart, i + 1); // matched substring
          matches.push({
            keyword: word,
            start: nextStart,
            end: i,
            acceptState: nextState.name
          });

          if (trace) {
            console.log(`  ACCEPT: "${word}" (${nextStart}-${i}) via ${nextState.name}`);
          }
        }

        // Keep the new path alive
        nextPaths.push({
          state: nextState,
          start: nextStart
        });
      }
    }

    // Move to next generation
    activePaths = nextPaths;

    // Optional: reduce duplicates (same state + same start) to avoid exploding paths
    // (This keeps behavior the same but improves performance.)
    const seen = new Set();
    activePaths = activePaths.filter(p => {
      const key = p.state.name + "|" + p.start;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  if (trace) {
    console.log("\nNFA TRACE END\n");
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
