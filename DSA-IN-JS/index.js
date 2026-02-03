var secondHighest = function (s) {
    let max = -1;
    let secMax = -1;

    for (let char of s) {
        if (char >= '0' && char <= '9') {
            const num = char - '0';

            if (num > max) {
                secMax = max;
                max = num;
            } else if (num < max && num > secMax) {
                secMax = num;
            }
        }
    }

    return secMax;
};



console.log(secondHighest("98"))

