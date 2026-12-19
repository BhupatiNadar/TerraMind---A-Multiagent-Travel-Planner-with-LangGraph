from  tavily import TavilyClient

import os

from dotenv import load_dotenv

load_dotenv()

Client=TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

def tavily_search(query):
    response=Client.search(
        query=query,
        max_results=5
    )
    # print("response: ",response)
    
    results=[]
    
    for i,r in enumerate(response['results'],1):
        
        # print("r: ",r)
        
        title=r.get("title","Unknown")
        url=r.get("url","")
        snippet=r.get("content","").strip()
        
        if len(snippet)>300:
            snippet=str(snippet[:300]).rsplit(" ",1)[0] + "..."
            
        results.append(f"{i}. **{title}**\n  {url} \n  {snippet}")
        
        # print("results: ", results)
    
    return "\n\n".join(results)