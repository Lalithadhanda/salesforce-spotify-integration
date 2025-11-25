import { LightningElement } from 'lwc';
import spotifyMethod from '@salesforce/apex/SpotifyIntegration.spotifyMethod';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
export default class SearchSpotify extends LightningElement {
    searchTracker;
    displayResult=false;
    trackData='';
    trackUrl='';
    changeHandler(event){
      this.searchTracker= event.target.value;

    }
    async handleSearchTrack(){
        let isValid=this.validateInput();
        if(isValid){
            try{
                let responseString=await spotifyMethod({
                    trackName:this.searchTracker});
                    let response=JSON.parse(responseString);
                    this.trackData=response.tracks.items[0];
                    this.trackUrl=this.trackData.album.images[0].url;
                    this.displayResult=true;
                }catch(error){
                    console.log(error);
                    this.showToast('Error','Something went Wrong','error');

                }
            }
        }
validateInput(){
   let isValid=true;
    let element=this.template.querySelector('lightning-input');
    if(!element.checkValidity()){
        element.reportValidity();
         isValid=false;

    }
    return isValid;
}
 showToast(title,message,variant) {
        const event = new ShowToastEvent({
            title: title,
            message:
                message,
                variant:variant
        });
        this.dispatchEvent(event);
    }
    get artistName(){
       let artistNameArr= this.trackData.artists.map(currItem=>currItem.name);
       let artistNameString=artistNameArr.join(",");
       return artistNameString;
    }
}


