function removeMidlleValue(arr)
{
    if (arr.length === 0)
    {
        return "No values";
    }
    let middleIndex = Math.floor(arr.length / 2);

    if (arr.length % 2 === 0)
    {
        arr.splice(middleIndex - 1 ,2)
    }
    else
    {
        arr.splice(middleIndex, 1);
    }
    return arr;
    
}

console.log(removeMidlleValue([1, 2, 3, 4]));
console.log(removeMidlleValue([1, 2, 3, 4, 5]));