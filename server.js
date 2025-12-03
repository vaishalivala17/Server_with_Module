// const http = require("http");
// const fs = require("fs");

// // COMMON FUNCTION → read HTML from pages folder
// function loadPage(pageName, res) {

//     fs.readFile(fileName, "utf8", (err, data) => {
//         if (!err) {
//             console.log("FileName : " , fileName)
//         }
//         res.write( "Hello..");
//         res.end(data);
//     });
// }

// const app = http.createServer((req, res) => {

//     if (req.url === "/" || req.url === "/home") {


//         res.write(home);
//         res.end();
//     }
//     else if (req.url === "/about") {
//         res.write("about", res);
//         res.end();

//     }
//     else {
//         res.write("Page not found..");
//         res.end();
//     }

// })



// app.listen(3000, (err) => {
//    if(!err){
//     ("Server running at http://localhost:3000");}
// });


const http = require("http");
const fs = require("fs");

// COMMON FUNCTION → read HTML from pages folder
function loadPage(fileName, res) {

    fs.readFile(fileName, "utf8", (err, data) => {
        console.log("FileName :", fileName);
        if (err) {
            res.write("Error loading page.");
            return res.end();
        }

        res.write(data || "Empty file");
        res.end();
    });
}

const app = http.createServer((req, res) => {

    if (req.url === "/" || req.url === "/home") {
        loadPage("./pages/home.html", res);
    }
    else if (req.url === "/about") {
        loadPage("./pages/about.html", res);
    }
    else {
        res.write("Page not found..");
        res.end();
    }

});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
