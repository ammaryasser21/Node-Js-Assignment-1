var createCounter = function(init) {
    let initialVal=init;
    let res=init;
    function increment(){
        console.log(++initialVal);
        return initialVal;
    }
        function reset(){
        initialVal=res;
        console.log(res);
        return res;
    }
        function decrement(){
        console.log( --initialVal);
        return  initialVal;
    }
    return {increment,reset,decrement};

};


const counter = createCounter(5);
counter.increment(); // 6
counter.reset(); // 5
counter.decrement(); // 4
 

const counter2 = createCounter(0);
counter2.increment(); // 1
counter2.increment(); // 2
counter2.decrement(); // 1
counter2.reset(); // 0
counter2.reset(); // 0