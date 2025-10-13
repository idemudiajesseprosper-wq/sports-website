import {Schema, models, model} from 'mongoose'

const newsSchema = new Schema({
  news: [{
    title: {type: String, required: true},
    description: {type: String, required: false},
    link: {type: String, required: true},
    image_url: {type: String, required: false, default: "/public/images/hero.jpeg"},
    category: [{type: String, required: false}]
  }]
})

export default models.News || model("News", newsSchema)