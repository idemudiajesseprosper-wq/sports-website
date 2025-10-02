import News from "../../../../models/news"
import {connectMongoDB} from "../../../../lib/connect"
import {NextResponse} from 'next/server'

export async function GET (){
    try {
        await connectMongoDB()
        const allNews = await News.find()

        if(!allNews) {
            return NextResponse.json({
                message: "News not found",
                 
             }
                ,{
                    status: 404
                })
        }

        return NextResponse.json({
            message: "All is well",
            allNews
        },
    {
        status: 200
    })


    } catch (error) {
        console.log(error)
        return NextResponse.json({
            message: "An error occured",
        },{
            status: 500
        })
    }
}

export async function PATCH (req){
    try{
        await connectMongoDB()

        const {news} = await req.json()

        if(!news) {
            return NextResponse({
                message: "All fields are required"
            },{
                status: 400
            })
        }

        await News.deleteMany({})


        const isSuccessfullySent = await News.create({news})

        if (!isSuccessfullySent){
            return NextResponse.json(
               {
                 message: "An error occured while saving to the database"
                },
                {
                    status: 500
                }
            )
        }

            return NextResponse.json(
               {
                 message: "Successfully saved to the database",
                 allNews: isSuccessfullySent
                },
                {
                    status: 201
                }
            )


    }catch(error){
        console.log(error)

        return NextResponse.json({
            message: "An error occured"
        },{
            status: 500
        })

    }
}
