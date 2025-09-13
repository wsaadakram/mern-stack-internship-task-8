#!/bin/bash

echo "Starting Task Manager Application..."
echo

echo "Installing React dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install React dependencies"
    exit 1
fi

echo
echo "Installing Express server dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install Express dependencies"
    exit 1
fi

echo
echo "Starting Express server on port 5000..."
npm start &
EXPRESS_PID=$!

echo
echo "Waiting 3 seconds for Express server to start..."
sleep 3

echo
echo "Starting React development server on port 3000..."
cd ..
npm start &
REACT_PID=$!

echo
echo "Both servers are starting up!"
echo "Express API: http://localhost:5000"
echo "React App: http://localhost:3000"
echo
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "kill $EXPRESS_PID $REACT_PID; exit" INT
wait
