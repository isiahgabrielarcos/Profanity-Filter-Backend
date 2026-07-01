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
      // and so on...
      case "o": 
        next.push(qOstart); 
        break;
      default: 
        break; // still returns [q0]
    }

    return next;
  };


  