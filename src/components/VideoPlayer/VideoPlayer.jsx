import React, { useRef } from "react";
import './VideoPlayer.css'
import video from '../../assets/video-clip.mp4'
const VideoPlayer=({playerVisibility,setPlayerVisibility})=>{
    const player= useRef(null);

    const closePlayer=(e)=>{
        if(e.target===player.current)
        {
            setPlayerVisibility(false);
        }
    }
    return (
        <div className={'video-player ' + (playerVisibility?'':"hide-video")} ref={player}
        onClick={closePlayer}>
            <video src={video} autoPlay muted controls></video>
        </div>
    )
};

export default VideoPlayer