import multer from "multer";
import path from "path";


const storage = multer.diskStorage({
    destination : (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename : (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
})


const fileFilter = async(req, file, cb) => {
    const allowedTypes = [".jpg", ".jpeg", ".png", ".pdg", ".csv", ".xlsx"];

    const ext = path.extname(file.originalname).toLowerCase();
   
    if(allowedTypes.includes(ext)){
        cb(null, true);
    }else{
        cb(new Error("file type is not supported"), false);
    }
}

const upload = multer({storage, fileFilter});

export default upload;