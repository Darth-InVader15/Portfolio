import React, { useState, useEffect } from 'react';

const Typewriter = ({ text, delay = 5 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return <span style={{ whiteSpace: 'pre-wrap' }}>{currentText}</span>;
};

function Terminal() {
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [output, setOutput] = useState(['Type `help` to see the list of available commands or `clear` to clear the screen' ]);
  const [figlet, setFiglet] = useState('');
  const [user, setUser] = useState('Guest'); // Default user name
  
  const commands = [
    'about', 'connect', 'kanye', 'interests', 'techstack', 'projects', 'currentroles', 'gui', 'schedule', 'help', 'clear', 'setuser'
  ];

  async function fetchArt() {
    try {
      const response = await fetch("/files/figlet.txt");
      const art = await response.text();
      setFiglet(art);
    } catch (error) {
      console.error('Error fetching ASCII art:', error);
    }
  }

  useEffect(() => {
    fetchArt();
  }, []);

  const handleCommand = async () => {
    
    const command = input.trim().toLowerCase();

    if (command.startsWith('setuser '))
    {
      const newUserName = command.replace('setuser ', '');
      setUser(newUserName);
      const res = "User name set to: " + newUserName;
      printOut(res);  
    } 
    else if(command === "connect")
    {
      const response = (
        <div>
        <p>
          <a href={`https://www.instagram.com/__i.r.i.d.e.s.c.e.n.t___/`} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </p>
        <p>
          <a href={`https://www.linkedin.com/in/darthinvader5/`} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
        <p>
          <a href={`mailto:piyush.singh1315@gmail.com`} target="_blank" rel="noopener noreferrer">
            Gmail
          </a>
        </p>
        <p>
          <a href={`https://github.com/Darth-InVader15`} target="_blank" rel="noopener noreferrer">
            Github
          </a>
        </p>
        <p>
          <a href={`https://drive.google.com/file/d/1oFpSKc-_dX1_2fvWIrYQP81g9FRg5b49/view?usp=drive_link`} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </p>
      </div>
      );
      // console.log(response);
      printOut(response);
    }
    
    else if(command === 'schedule')
    {
      const response = "Opening Google Calendar to schedule a meeting...";
      printOut(response);
      window.open('https://calendar.google.com/calendar/u/0/r/eventedit?add=piyush.singh1315@gmail.com', '_blank');
    }

    else if(command === 'clear')
      {
        setOutput([]);
      }
    else if(command === 'kanye')
    {
      try {
        const response = await fetch("https://api.kanye.rest");
        const res = await response.json();
    
        if (res && res.quote) {
          const txt = res.quote;
          printOut("`" + txt + "` --Kanye West");
        } else {
          console.log("Error: Quote not found in the response");
        }
      } catch (error) {
        console.error("Error fetching Kanye quote:", error);
      }
    }
    else{
      try {
        const response = await fetch(`/files/${command}.txt`);
        console.log("here");
        // const cont = await response.text();
        // printOut(cont);
        if(response.status === 200 && response.headers.get('content-type') === 'text/plain; charset=utf-8')
        {
          console.log("passed");
          const cont =  await response.text();
          printOut(cont);
        }
        else
        {
          console.log("failed");
          if(command !== "help" )
          {
            var ment = "Command not recognized: `" + command + "`. ";
          }
          else var ment = "";
          let statement = ment +  " Here's a list of commands you can try:-\n\n " +
           "about, connect, kanye, interests, techstack, projects, currentroles, gui, schedule. \n" + "You can change the user by `setuser <your name>`";// + "Or try `kudo pop install fun` to install some fun commands";
          printOut(statement);      
        }
      } catch (error) {
        console.log("Error fetching data: ", error);
        return "Error...... Its not you, its us"
      } 
    }
        
    function printOut(response) {
      let content = response;
      if (typeof response === 'string') {
        content = <Typewriter text={response} />;
      }
      const newOutput = [
        <span key={output.length}>
          <span className='operator'>{user}</span>
          <span id='op'>@darthnet:</span> {input}
        </span>,
        content,
      ];
      setOutput(prevOutput => [...prevOutput, ...newOutput]);
    }
    setInput('');
    setSuggestion('');
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    if (val) {
      const match = commands.find(cmd => cmd.startsWith(val.toLowerCase()));
      setSuggestion(match || '');
    } else {
      setSuggestion('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand();
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestion) {
        setInput(suggestion);
        setSuggestion('');
      }
    }
  };

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <div className="terminal-buttons">
          <div className="terminal-button red"></div>
          <div className="terminal-button yellow"></div>
          <div className="terminal-button green"></div>
        </div>
        <div className="terminal-title">darthnet — -zsh</div>
      </div>
      <div className="terminal-body">
        <div className="figlet">
          {figlet.split('\n').map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>

        <div className='footer'> Welcome to <span className='tit'>Darth-Shell</span>, a terminal themed page for <span className='tit'>Darth InVader</span></div>
        <div className="terminal-output">
          {output.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        <div className="terminal-input">
          <span><span className='operator'>{user}</span><span id='op'>@darthnet:</span>&gt;</span>
          <div style={{ position: 'relative', flexGrow: 1 }}>
          {suggestion && input && (
            <input
              type="text"
              value={suggestion}
              readOnly
              style={{
                fontFamily: 'monospace',
                position: 'absolute',
                top: 0,
                left: 0,
                color: 'gray',
                backgroundColor: 'transparent',
                border: 'none',
                outline: 'none',
                width: '100%',
                pointerEvents: 'none'
              }}
            />
          )}
            <input
              type="text"
              placeholder="Type a command..."
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              style={{
                fontFamily: 'monospace',
                position: 'relative',
                zIndex: 1,
                background: 'transparent',
                width: '100%',
                border: 'none',
                outline: 'none',
                color: 'inherit'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Terminal;
