export function chunk(array, divisions) {
    if (!Array.isArray(array)) {
        throw new TypeError("Expected an Array");
    }
    if (!Number.isInteger(divisions) || divisions <= 0) {
        throw new RangeError("Divisions must be a positive integer");
    }

    const result = [];

    if (array.length <= 0) {
        return result;
    }

    for (let i = 0; i < array.length; i += divisions) {
        let tempArr = [];
        let index = i;
        for (let j = 0; j < divisions; j++) {
            if (index >= array.length) {
                break;
            }
            tempArr.push(array[index]);
            index++;
        }
        result.push(tempArr);
    }

    return result;
}

export function chunk1(array, divisions) {
    if (!Array.isArray(array)) {
        throw new TypeError("Expected an Array");
    }
    if (!Number.isInteger(divisions) || divisions <= 0) {
        throw new RangeError("Divisions must be a positive integer");
    }

    const result = [];

    if (array.length <= 0) {
        return result;
    }

    let aux = [];
    let counter = 0;
    array.forEach((element, index) => {
        aux.push(element);
        counter = (counter + 1) % divisions;
        if (counter == 0 || array.length - 1 === index) {
            result.push(aux);
            aux = [];
        }
    });

    return result;
}

export function chunk2(array, divisions) {
    if (!Array.isArray(array)) {
        throw new TypeError("Expected an Array");
    }
    if (!Number.isInteger(divisions) || divisions <= 0) {
        throw new RangeError("Divisions must be a positive integer");
    }

    const result = [];

    if (array.length <= 0) {
        return result;
    }

    for (let i = 0; i < array.length; i += divisions) {
        result.push(array.slice(i, i + divisions));
    }

    return result;
}