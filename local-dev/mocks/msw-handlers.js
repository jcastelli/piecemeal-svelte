// src/mocks/handlers.js
import { http, HttpResponse } from 'msw'
import { newsItems, comMainCampusNewsItems } from './mockContent.js'
 
export const handlers = [
  // Intercept "GET https://med.uc.edu/api/default/newsitems" requests...
  http.get('https://med.uc.edu/api/default/newsitems', () => {
    // ...and respond to them using this JSON response.
    return HttpResponse.json(newsItems)
  }),
  http.get('https://www.uc.edu/news/search/_jcr_content.rss', () => {
    return HttpResponse.json(comMainCampusNewsItems)
  }),
]