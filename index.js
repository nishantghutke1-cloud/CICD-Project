import express from 'express'
const app=express()
const PORT =process.env.Port ?? 8080

app.get ('/',(reg,res) =>{
    return res.json({ msg:'Hello from the serversssss'})
})

app.listen(PORT, () => {
    console.log('server is up and running on port ${PORT}')
})