const {Router}=require("express");
const multer=require("multer");
const cloudinary = require("../services/cloudinary");


const Blog=require("../models/blog");
const Comment=require("../models/comment");

const router=Router();


const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
});


function handleUpload(file) {
    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "Blogify",
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(file.buffer);
    });
}

router.get("/add-new",(req,res)=>{
    return res.render("addBlog", {
        user:req.user,
    });
});


router.get("/:id",async (req,res)=>{
    const blog= await Blog.findById(req.params.id).populate("createdBy");
    const comments=await Comment.find({blogId:req.params.id}).populate(
        "createdBy"
)
    return res.render("blog",{
        user:req.user,
        blog,
        comments,
    })
})

router.post("/comment/:blogId",async(req,res)=>{
    await Comment.create({
        content:req.body.content,
        blogId:req.params.blogId,
        createdBy:req.user._id,
    });
    return res.redirect(`/blog/${req.params.blogId}`);
})

router.post("/", upload.single("coverImage"), async (req, res) => {

    try {
        const { title, body } = req.body;

        if (!req.file) {
            return res.status(400).send("Cover image is required");
        }

        const result = await handleUpload(req.file);

        const blog = await Blog.create({
            body,
            title,
            createdBy: req.user._id,
            coverImageURL: result.secure_url,
        });

        return res.redirect(`/blog/${blog._id}`);

    } catch (error) {
        console.log("Cloudinary Upload Error:", error);
        return res.status(500).send("Image upload failed");
    }

});



module.exports =router;
