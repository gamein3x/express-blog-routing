import express from "express";

const app = express();

app.use(express.static('public'));

// Listen
app.listen(6969, (error) => {
    if (error) {
        console.log('Errore dal server');
    } else {
        console.log('Server in ascolto. Wela');
    }
});
