export function getFinalState(baseState, queue) {
  let finalState = baseState;

  // TODO: do something with the queue...
  // check log**
  // console.log(baseState, queue);

  // one by one iterate over the queue..
  // i.e., grab each queue's incoming value..
  queue.forEach(function (incomingVal, index) {
    // update the final value or state w' queue's value..
    // accordingly if number or function..
    typeof incomingVal == "function"
      ? (finalState = incomingVal(finalState))
      : (finalState = incomingVal);

    // check log.. the type of queue's value..
    // console.log(typeof incomingVal);
  });

  return finalState;
}
