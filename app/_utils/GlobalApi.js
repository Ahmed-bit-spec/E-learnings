const { gql, request } = require("graphql-request")

const MasterUrl = 'https://ap-south-1.cdn.hygraph.com/content/cmlatz1q401lj07w47jhrccsb/master'


const getAllCourseList = async () => {

    const query = gql `
    
    
  query MyQuery {
  coursesLists {
    name
    desc
    price
    reactNative {
      id
      url
    }
    slug
    chapters {
      name
      videoUrl
    }
  }
}`

const result = await request(MasterUrl, query);
return result
}

const getCourseBySlug = async(courseId) => {

  const query = gql `
  
  query MyQuery {
  coursesList(where: {slug: "${courseId}"}) {
    id
    name
    desc
    bigDesc{
    markdown
    }
    chapters {
      coursesList {
        id
      }
      videoUrl
      name
    }
  }
}
  `
  const result = await request(MasterUrl, query);
  return result

}

export default {getAllCourseList, getCourseBySlug}