const notes = [12, 8, 15, 17, 9, 14, 19];


function moyenne()
{
    const moy = notes.reduce(function(acc, valeur){
    return acc + valeur; }, 0) ;
    return moy/ notes.length;
}

const sup10 = function()
{
    return notes.filter(notes => notes >= 10);
}


const afficher = () => {
     console.log("Moyenne = " ,moyenne());
     console.log("Notes valides : ", sup10());
    }