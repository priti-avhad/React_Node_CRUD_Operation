import axios  from "axios";

class APIService
{
    saveQuestion(saveData)
    {
        console.log(saveData.saveQuestion);
        console.log(saveData.opt_a);
        console.log(saveData.opt_b);
        console.log(saveData.opt_c);
        console.log(saveData.opt_d);
        console.log(saveData.ans)

        return axios.post("http://localhost:3000/saveemp",saveData)
        .then((res)=>
        {
            console.log("response",res.data); 
            return res.data;
        })
        .catch((err)=>
        {
            console.error("error shows",err);
            throw err;
        })
    }
}

export default new APIService();