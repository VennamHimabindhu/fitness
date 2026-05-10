console.log("FutureFit Gym Loaded 🚀");



// AI WORKOUT GENERATOR

function generateWorkout(){

  const goal =
  document.getElementById("goal").value;

  const level =
  document.getElementById("level").value;

  let workout = "";



  // WEIGHT LOSS

  if(goal === "Weight Loss"){

    workout = `

    <h3>🔥 ${goal} (${level})</h3>

    <ul>

      <li>🏃 30 Min Treadmill Running</li>

      <li>🔥 HIIT Circuit Training</li>

      <li>🚴 20 Min Cycling</li>

      <li>💪 Mountain Climbers</li>

      <li>⚡ Jump Rope - 15 Minutes</li>

      <li>🧘 Stretching & Recovery</li>

      <li>🥗 Maintain calorie deficit diet</li>

      <li>💧 Drink 3L water daily</li>

    </ul>

    `;

  }



  // MUSCLE GAIN

  else if(goal === "Muscle Gain"){

    workout = `

    <h3>💪 ${goal} (${level})</h3>

    <ul>

      <li>🏋️ Bench Press - 4 Sets</li>

      <li>🏋️ Deadlifts - 5 Sets</li>

      <li>💪 Pull Ups - 3 Sets</li>

      <li>🦵 Heavy Squats</li>

      <li>🔥 Dumbbell Shoulder Press</li>

      <li>🍗 High Protein Diet</li>

      <li>🥚 Increase daily protein intake</li>

      <li>😴 Sleep minimum 8 hours</li>

    </ul>

    `;

  }



  // STRENGTH

  else if(goal === "Strength"){

    workout = `

    <h3>⚡ ${goal} (${level})</h3>

    <ul>

      <li>🏋️ Heavy Squats - 5x5</li>

      <li>⚡ Power Cleans</li>

      <li>🔥 Sled Push Training</li>

      <li>💥 Battle Rope Intervals</li>

      <li>🏋️ Weighted Pull Ups</li>

      <li>🥩 Increase strength-focused nutrition</li>

      <li>💧 Hydration & electrolyte balance</li>

      <li>🛌 Proper muscle recovery sessions</li>

    </ul>

    `;

  }



  // HOURGLASS BODY

  else if(goal === "Hourglass Body"){

    workout = `

    <h3>🍑 ${goal} (${level})</h3>

    <ul>

      <li>🍑 Hip Thrusts - 4 Sets</li>

      <li>🦵 Bulgarian Split Squats</li>

      <li>🔥 Cable Kickbacks</li>

      <li>💪 Shoulder Press for upper body shape</li>

      <li>⚡ Lat Pulldowns for V-taper</li>

      <li>🧘 Waist-focused core training</li>

      <li>🥗 High protein balanced diet</li>

      <li>💧 Drink 3L water daily</li>

    </ul>

    `;

  }



  // GLUTE GROWTH

  else if(goal === "Glute Growth"){

    workout = `

    <h3>🍑 ${goal} (${level})</h3>

    <ul>

      <li>🏋️ Barbell Hip Thrusts</li>

      <li>🔥 Romanian Deadlifts</li>

      <li>🦵 Walking Lunges</li>

      <li>⚡ Glute Bridges</li>

      <li>🍑 Cable Kickbacks</li>

      <li>🥩 Protein-rich meals</li>

      <li>😴 Proper muscle recovery</li>

    </ul>

    `;

  }



  // ABS FOCUS

  else if(goal === "Abs Focus"){

    workout = `

    <h3>🔥 ${goal} (${level})</h3>

    <ul>

      <li>⚡ Hanging Leg Raises</li>

      <li>💪 Cable Crunches</li>

      <li>🔥 Russian Twists</li>

      <li>🏃 Incline Walking</li>

      <li>🧘 Plank Holds</li>

      <li>🥗 Calorie deficit nutrition</li>

      <li>💧 Reduce sugary foods</li>

    </ul>

    `;

  }



  // FULL BODY TONING

  else if(goal === "Full Body Toning"){

    workout = `

    <h3>✨ ${goal} (${level})</h3>

    <ul>

      <li>🏋️ Dumbbell Squats</li>

      <li>🔥 Push Ups</li>

      <li>⚡ Resistance Band Workouts</li>

      <li>🦵 Lunges</li>

      <li>💪 Light Strength Training</li>

      <li>🏃 20 Min Cardio</li>

      <li>🥗 Balanced clean diet</li>

    </ul>

    `;

  }



  // LEAN BODY

  else if(goal === "Lean Body"){

    workout = `

    <h3>🌙 ${goal} (${level})</h3>

    <ul>

      <li>🏃 Treadmill Jogging</li>

      <li>🔥 HIIT Workouts</li>

      <li>💪 Functional Training</li>

      <li>⚡ Full Body Circuit</li>

      <li>🧘 Yoga Recovery</li>

      <li>🥗 Clean high-protein meals</li>

      <li>💧 Hydration tracking</li>

    </ul>

    `;

  }



  document.getElementById("workout-result")
  .innerHTML = workout;

}



// CALORIE CALCULATOR

function calculateCalories(){

  const weight =
  document.getElementById("weight").value;

  const height =
  document.getElementById("height").value;

  if(weight === "" || height === ""){

    document.getElementById("calorie-result")
    .innerHTML =

    "<p>Please enter weight and height.</p>";

    return;
  }

  const calories =
  (10 * weight) + (6.25 * height);

  document.getElementById("calorie-result")
  .innerHTML =

  `
  <h3>
  🔥 ${Math.round(calories)}
  Calories/day
  </h3>
  <p>
  Estimated daily calorie requirement based on your body stats.
  </p>
  `;
}