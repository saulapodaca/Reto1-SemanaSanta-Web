
function prepareActivities(activities) {

    //eliminamos los duplicados usando set, que solo permite valores unicos
    const uniqueActivities = [...new Set(activities)];

    //ordenamos el arreglo de actividades unicas de menor a mayor
    uniqueActivities.sort((a, b) => a - b);

    //regresamos el arreglo de actividades unicas y ordenadas
    return uniqueActivities;
}


// Pruebas
const activities1 = [3, 1, 2, 3, 4, 2, 5];
const plannedActivities1 = prepareActivities(activities1);
console.log(plannedActivities1); // [1, 2, 3, 4, 5]

const activities2 = [6, 5, 5, 5, 5];
const plannedActivities2 = prepareActivities(activities2);
console.log(plannedActivities2); // [5, 6]

const activities3 = [];
const plannedActivities3 = prepareActivities(activities3);
console.log(plannedActivities3); // []
// No hay actividades, la lista queda vacía