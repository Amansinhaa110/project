import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  togglePlay, 
  setVolume, 
  nextTrack, 
  prevTrack 
} from '../store/playerSlice';
import { 
  FaPlay, 
  FaPause, 
  FaStepForward, 
  FaStepBackward, 
  FaVolumeUp 
} from 'react-icons/fa';

const Player = () => {
  const dispatch = useDispatch();
  const { currentTrack, isPlaying, volume, progress } = useSelector(state => state.player);

  if (!currentTrack) return null;

  const handlePlayPause = () => {
    dispatch(togglePlay());
  };

  const handleNext = () => {
    dispatch(nextTrack());
  };

  const handlePrev = () => {
    dispatch(prevTrack());
  };

  const handleVolumeChange = (e) => {
    dispatch(setVolume(parseInt(e.target.value)));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="player">
      <div className="player-info">
        <img 
          src={currentTrack.image} 
          alt={currentTrack.title} 
          className="player-image"
        />
        <div className="player-details">
          <div className="player-title">{currentTrack.title}</div>
          <div className="player-artist">{currentTrack.artist}</div>
        </div>
      </div>
      
      <div className="player-controls">
        <div className="control-buttons">
          <button className="control-btn" onClick={handlePrev}>
            <FaStepBackward />
          </button>
          <button className="control-btn play-pause" onClick={handlePlayPause}>
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button className="control-btn" onClick={handleNext}>
            <FaStepForward />
          </button>
        </div>
        
        <div className="progress-bar">
          <span className="progress-time">{formatTime(progress)}</span>
          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${(progress / currentTrack.duration) * 100}%` }}
            ></div>
          </div>
          <span className="progress-time">{formatTime(currentTrack.duration)}</span>
        </div>
      </div>
      
      <div className="player-volume">
        <FaVolumeUp />
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
        />
      </div>
    </div>
  );
};

export default Player;