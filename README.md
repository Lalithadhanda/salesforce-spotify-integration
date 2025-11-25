🎵 Salesforce Spotify Integration (LWC + Apex + Named Credentials)

This project demonstrates how to integrate Salesforce with the Spotify Web API using:

Lightning Web Components (LWC)

Apex REST callouts

Named Credentials

Spotify Web API Search Endpoint

🚀 Features

✔ Search for tracks using the Spotify API
✔ Display track details (name, artist, album image)
✔ LWC UI connected to Apex
✔ Secure API callout using Named Credentials
✔ Handles errors gracefully
✔ Follows Salesforce best practices
🏗 Architecture Flow
LWC → Apex Method → Named Credential → Spotify API → Response → LWC UI

📁 Folder Structure
force-app/main/default
│
├── classes
│   ├── SpotifyIntegration.cls
│   └── SpotifyIntegration.cls-meta.xml
│
└── lwc
    └── searchSpotify
        ├── searchSpotify.html
        ├── searchSpotify.js
        ├── searchSpotify.js-meta.xml
        └── searchSpotify.css (optional)

🔐 Prerequisites

Before using this project, configure:

1. Spotify Developer Account

Create a Spotify App

Generate Client ID & Client Secret

Obtain an Access Token

2. Named Credential

Create a Named Credential:

Label: Spotify
Name: Spotify
URL: https://api.spotify.com
Authentication: Bearer Token
Token: <your access token>

📡 Apex Callout Code
public with sharing class SpotifyIntegration {
    @AuraEnabled
    public static String spotifyMethod(String trackName) {

        String encodeName = EncodingUtil.urlEncode(trackName, 'UTF-8');

        HttpRequest req = new HttpRequest();
        req.setMethod('GET');
        req.setEndpoint('callout:Spotify/v1/search?q=' + encodeName + '&type=track&limit=1');

        Http http = new Http();
        HttpResponse res = http.send(req);

        if(res.getStatusCode() == 200){
            return res.getBody();
        }
        throw new AuraHandledException(res.getBody());
    }
}

💻 LWC Component
searchSpotify.js
import { LightningElement, track } from 'lwc';
import spotifyMethod from '@salesforce/apex/SpotifyIntegration.spotifyMethod';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class SearchSpotify extends LightningElement {
    searchTracker = '';
    @track trackInfo;

    changeHandler(event) {
        this.searchTracker = event.target.value;
    }

    async handleSearchTrack() {
        try {
            let responseString = await spotifyMethod({ 
                trackName: this.searchTracker 
            });
            
            let response = JSON.parse(responseString);
            this.trackInfo = response.tracks.items[0];
        } catch(error) {
            this.showToast('Error', error.body.message, 'error');
        }
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({ title, message, variant })
        );
    }
}

<img width="1366" height="624" alt="Screenshot (912)" src="https://github.com/user-attachments/assets/66fdf209-86e1-4670-8653-e295ddf8a9d4" />



🙌 Contributions

Pull requests are welcome!
