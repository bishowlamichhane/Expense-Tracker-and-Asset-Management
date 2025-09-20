import multer from "multer"

const storage = multer.diskStorage({
    destination:function (req,res,cb:any){
        cb(null,'./public/images')
    },
    filename:function(req,file,cb:any){
        cb(null,file.originalname)
    }

})

export const uplaod  = multer({
    storage
})


