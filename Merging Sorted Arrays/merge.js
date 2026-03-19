const merged = [];
function mergeArrays() {
    let arr1 = document.getElementById("arr1").value.split(",").map(Number);
    let arr2 = document.getElementById("arr2").value.split(",").map(Number);

    let i = 0, j = 0 ;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            merged.push(arr1[i]);
            i++;
        } else {
            merged.push(arr2[j]);
            j++;
        }
    }

    while (i < arr1.length) merged.push(arr1[i++]);
    while (j < arr2.length) merged.push(arr2[j++]);

    document.getElementById("result").innerHTML = "Merged Array: " + merged;
}