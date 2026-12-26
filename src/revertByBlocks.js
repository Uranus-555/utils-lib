
function reverseByBlocks(array, blockLength) {
    function swapBlock(array, blockStart, blockEnd) {
        while (blockStart < blockEnd) {
            //Swap items
            const tmp = array[blockStart];
            array[blockStart] = array[blockEnd];
            array[blockEnd] = tmp;
            //Move cursors
            blockStart++;
            blockEnd--;
        }
    };

    if (blockLength > 1)
        for (let i = 0; i < array.length; i += blockLength)
            swapBlock(array, i, Math.min(array.length, i + blockLength) - 1);
}

function reverse(array, divisions) {

    for (let i = 0; i < array.length; i += divisions) {
        let firstIndex = i;
        let lastIndex = firstIndex + divisions - 1;
        let counter = 0;

        if (lastIndex + 1 > array.length) {
            lastIndex = array.length - 1;
        }

        while (counter < divisions) {
            if (lastIndex > firstIndex) {
                let aux = array[firstIndex];

                array[firstIndex] = array[lastIndex];
                array[lastIndex] = aux;

                firstIndex++;
                lastIndex--;
            }
            counter++;
        }
    }
}

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const n = 3;

const arr1 = array.filter(x => true);
const arr2 = array.filter(x => true);

reverseByBlocks(arr1, n);
reverse(arr2, n);

let success = true;
for (let i = 0; i < array.length; i++) {
    if (arr1[i] !== arr2[i]) {
        success = false;
        break;
    }
}

console.log(arr1);
console.log(arr2);
console.log(success ? "Success" : "Failed");