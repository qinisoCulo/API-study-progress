const express = require("express");
const app = express();
const PORT=3000;
app.use(express.json());
const tasks=[
    {
        id:1,
        task:"code",
        time:"09:00",
        date:"may 23"

    },
    {
        id:2,
       task:"code",
        time:"09:00",
        date:"may 24"
    }
];

app.get("/",(req,res)=>{
res.send("home page");
});


app.get("/api/v1/tasks",(req,res)=>{

res.status(200).json({
success: true,
count:tasks.length,
data:tasks
});
});


app.post("/api/v1/tasks",(req,res)=>{
const newTask={

    task:req.body.task,
    time:req.body.time,
    date:req.body.date
};

res.status(201).json({

    sucess:true,
    messages:"new task added",
    data:newTask

});

});


app.delete("/api/v1/tasks/:id",(req,res)=>{
 const id = Number(req.params.id);

 const taskIndex = tasks.findIndex(item=>item.id===id);

  if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }
 const deleteTask = tasks.slice(taskIndex,1)[0];


 res.status(200).json({


    successful:true,
    message:"record deleted",
    data: deleteTask


 });


});

app.put("/api/v1/tasks/:id",(req,res)=>{
const id =Number(req.params.id);

const findTask = tasks.find(item=>item.id===id);

const{task,time,date}=req.body;

if (!findTask){
    res.status(400).json({
            success:false,
            message:"record not found"
     });
   };

findTask.task=task.trim();
findTask.time=time.trim();
findTask.date=date.trim();


res.status(200).json({
 success:true,
 message:"successfully updated"


});


});




app.listen(PORT, ()=>{
console.log(`server runing at PORT ${PORT}`);
});