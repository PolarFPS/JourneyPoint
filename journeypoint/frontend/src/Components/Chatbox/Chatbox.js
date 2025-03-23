import React, { useState, useEffect } from 'react';
import { Launcher } from 'react-chat-window';

export default function Chatbox() {
  const [state, setState] = useState({
    messageList: [],
    newMessagesCount: 0,
    isOpen: false,
    fileUpload: true,
  });

  function onMessageWasSent(message) {
    let temp = JSON.parse(JSON.stringify(message));
    temp.author = localStorage.getItem("username");
    try {
    const response = fetch("https://jp-backend-kc80.onrender.com/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(temp),
      });
      const data = response.json();
    }
    catch(error)
    {

    }
    setState(state => ({
      ...state,
      messageList: [...state.messageList, message]
    }));
  }

//   function onFilesSelected(fileList) {
//     const objectURL = window.URL.createObjectURL(fileList[0]);

//     setState(state => ({
//       ...state,
//       messageList: [
//         ...state.messageList,
//         {
//           type: 'file', author: 'me',
//           data: {
//             url: objectURL,
//             fileName: fileList[0].name,
//           }
//         }
//       ]
//     }));
//   }

  function sendMessage(text) {
    if (text.length > 0) {
      const newMessagesCount = state.isOpen ? state.newMessagesCount : state.newMessagesCount + 1;

      setState(state => ({
        ...state,
        newMessagesCount: newMessagesCount,
        messageList: [
          ...state.messageList,
          {
            author: 'them',
            type: 'text',
            data: { text }
          }
        ]
      }));
    }
  }

  function onClick() {
    setState(state => ({
      ...state,
      isOpen: !state.isOpen,
      newMessagesCount: 0
    }));
  }

  useEffect(() => {
    const interval = setInterval(() => {
        fetch('https://jp-backend-kc80.onrender.com/message', {
            // mode: 'no-cors',
            method: 'GET',
            headers: {
              Accept: 'application/json',
            },
          },
          ).then(response => {
            if (response.ok) {
              response.json().then(json => {
                const username = localStorage.getItem("username");
                json.forEach(element => {
                    if (element.author == username)
                    {
                        element.author = "me";
                    }
                    else
                    {
                        element.author = "them";
                    }
                });
                const newMessagesCount = state.isOpen ? state.newMessagesCount : json.length - state.newMessagesCount;
                setState(state => ({
                    ...state,
                    newMessagesCount: newMessagesCount,
                    messageList: json
                  }));
                // sendMessage(json.data.text);
              });
            }
          });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>

      <Launcher
        agentProfile={{
          teamName: 'Journeypoint Chat',
          imageUrl: "../../images/JourneyPoint.png"
        }}
        onMessageWasSent={onMessageWasSent}
        // onFilesSelected={onFilesSelected}
        messageList={state.messageList}
        newMessagesCount={state.newMessagesCount}
        // onClick={onClick}
        // isOpen={state.isOpen}
        showEmoji
        fileUpload={state.fileUpload}
        pinMessage={{
          imageUrl: '../../images/JourneyPoint.png',
        }}
      />
    </div>
  );
}