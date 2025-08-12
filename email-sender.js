const nodemailer =require('nodemailer');
let transporter= nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'muturigatha266@gmail.com',
        pass:'37087265'
    }
});
let mailOptions={
    from:'youremail2gmail.com',
    to:'recipient@gmail.com',
    subject:'Hello from Node',
    text:'This is a test email sent with Node.js and nodemailer!'
};
transporter.sendMail(mailOptions, function(error, info){
    if(error){
        console.log(error)
    }else{
        console.log('Email sent:'=info.response);
    }
});