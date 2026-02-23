export default function handler(req,res){

  const { email } = req.query

  if(!email){
    return res.status(400).json({error:"Email required"})
  }

  res.status(200).json({
    email,
    messages:[
      {
        subject:"Welcome to Temp Mail",
        body:"Temp Mail Engine berhasil aktif 🚀"
      }
    ]
  })
}