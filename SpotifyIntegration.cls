public  class SpotifyIntegration {
    @AuraEnabled
    public static String spotifyMethod(String trackName){
        String encodeName=EncodingUtil.urlEncode(trackName,'UTF-8');
        Http hp=new Http();
        HttpRequest req=new HttpRequest();
        req.setEndpoint('callout:Spotify/v1/search?q='+encodeName+'&type=track&limit=1&offset=1');
        req.setMethod('GET');
        try{
        HttpResponse res=hp.send(req);
        system.debug('Response'+res.getBody());
        system.debug('Response status code'+res.getStatusCode());
        system.debug('Response status:' + res.getStatus());
        if(res.getStatusCode() == 200){
            return res.getBody();
        }else{
            throw new AuraHandledException(res.getBody());
        }
    }catch(exception ex){
    System.debug(ex.getMessage());
    throw new AuraHandledException(ex.getMessage());
    //return ex.getMessage();
}
    }
}