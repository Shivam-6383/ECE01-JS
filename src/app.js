import fs from 'fs'
import express from 'express'
app.get("/ap1/v1/books", (req, res) => {
    res.json({
        status: "success",
        data: {
            book: bookDate
        }
    })
})
