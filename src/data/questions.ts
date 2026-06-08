import type { Question } from "../types";

export const questions: Question[] = [
  {
    id: "offense-001",
    category: "Offense",
    difficulty: "Beginner",
    question: "A defender is denying you hard on the wing. What is the best off-ball response?",
    choices: [
      "Stand still and wait",
      "Back cut toward the basket",
      "Move farther behind the three-point line",
      "Call for a screen every time",
    ],
    correctAnswer: "Back cut toward the basket",
    explanation:
      "When a defender overplays the passing lane, a back cut uses their pressure against them and creates a layup chance.",
  },
  {
    id: "offense-002",
    category: "Offense",
    difficulty: "Beginner",
    question: "Your teammate drives middle and your defender turns their head to help. What should you do?",
    choices: [
      "Stay still behind the defender",
      "Cut or drift into the open passing window",
      "Run toward the ball handler",
      "Screen your own teammate",
    ],
    correctAnswer: "Cut or drift into the open passing window",
    explanation:
      "When your defender helps, you create value by moving where the ball handler can see and pass to you.",
  },
  {
    id: "offense-003",
    category: "Offense",
    difficulty: "Intermediate",
    question: "A defender closes out out of control with their feet crossed. What is the strongest first read?",
    choices: [
      "Attack the closeout",
      "Hold the ball until they recover",
      "Take a step-back fadeaway",
      "Pass without looking at the rim",
    ],
    correctAnswer: "Attack the closeout",
    explanation:
      "An off-balance closeout gives you an advantage. A quick, controlled drive forces the defense to rotate.",
  },
  {
    id: "offense-004",
    category: "Offense",
    difficulty: "Beginner",
    question: "In transition, you have a 2-on-1 fast break. When should you pass?",
    choices: [
      "As soon as you cross half court",
      "After you force the defender to commit",
      "Only after stopping completely",
      "Never pass on a fast break",
    ],
    correctAnswer: "After you force the defender to commit",
    explanation:
      "Make the lone defender choose. Once they commit to the ball, pass to your teammate for the easier finish.",
  },
  {
    id: "offense-005",
    category: "Offense",
    difficulty: "Intermediate",
    question: "On a pick and roll, both defenders jump at the ball handler. What is usually open?",
    choices: [
      "The screener rolling to the rim",
      "A contested pull-up",
      "A reset to half court",
      "A five-second hold",
    ],
    correctAnswer: "The screener rolling to the rim",
    explanation:
      "When two defenders guard the ball, another offensive player is open. The short roll or direct roll is the first read.",
  },
  {
    id: "offense-006",
    category: "Offense",
    difficulty: "Beginner",
    question: "Your team is spaced with four players outside and one inside. Why is spacing important?",
    choices: [
      "It makes every pass slower",
      "It creates driving lanes and harder help rotations",
      "It keeps everyone close to the ball",
      "It prevents any cutting",
    ],
    correctAnswer: "It creates driving lanes and harder help rotations",
    explanation:
      "Good spacing stretches the defense, creates room to drive, and makes every help defender cover more ground.",
  },
  {
    id: "defense-001",
    category: "Defense",
    difficulty: "Beginner",
    question: "The ball handler drives baseline and your matchup is one pass away. What should you do first?",
    choices: [
      "Stay glued to your player",
      "Drop to help, then recover",
      "Run to the opposite corner",
      "Reach for a steal",
    ],
    correctAnswer: "Drop to help, then recover",
    explanation:
      "Baseline drives need early help. Stop the layup first, then recover when the pass leaves the driver.",
  },
  {
    id: "defense-002",
    category: "Defense",
    difficulty: "Beginner",
    question: "A shot goes up and your player is near the rim. What is your first job?",
    choices: ["Leak out for offense", "Box out", "Watch the ball", "Ask for the outlet"],
    correctAnswer: "Box out",
    explanation:
      "Find your matchup, make contact, and create space before chasing the rebound.",
  },
  {
    id: "defense-003",
    category: "Defense",
    difficulty: "Intermediate",
    question: "You are closing out to a good shooter. What should your closeout take away first?",
    choices: [
      "The rhythm catch-and-shoot three",
      "Every possible drive",
      "The sideline referee's view",
      "Your own help position",
    ],
    correctAnswer: "The rhythm catch-and-shoot three",
    explanation:
      "Against a shooter, arrive under control with high hands so the shot is rushed or taken away without giving up a blow-by.",
  },
  {
    id: "defense-004",
    category: "Defense",
    difficulty: "Beginner",
    question: "Your teammate gets beat at the top of the key. What is the weak-side defender watching?",
    choices: [
      "Only their own player",
      "The ball and the most dangerous pass",
      "The scoreboard",
      "The coach only",
    ],
    correctAnswer: "The ball and the most dangerous pass",
    explanation:
      "Weak-side defenders must see both the ball and their matchup, then rotate if the drive threatens the rim.",
  },
  {
    id: "defense-005",
    category: "Defense",
    difficulty: "Intermediate",
    question: "A screen is coming and your team calls 'switch.' What must happen immediately?",
    choices: [
      "Both defenders guard the screener",
      "Both defenders stop talking",
      "Each defender takes the other's matchup",
      "The nearest bench player calls timeout",
    ],
    correctAnswer: "Each defender takes the other's matchup",
    explanation:
      "A switch works only if both defenders communicate and pick up the new matchup right away.",
  },
  {
    id: "defense-006",
    category: "Defense",
    difficulty: "Beginner",
    question: "In transition defense, what should the first defender back usually protect?",
    choices: ["The rim", "The sideline", "The scorer's table", "The corner only"],
    correctAnswer: "The rim",
    explanation:
      "The first defender back must stop the easiest basket. Protecting the rim buys time for teammates to recover.",
  },
  {
    id: "rules-001",
    category: "Rules",
    difficulty: "Beginner",
    question: "What causes a double dribble?",
    choices: [
      "Dribbling with your weak hand",
      "Stopping your dribble, then starting another dribble",
      "Passing after one dribble",
      "Changing speeds while dribbling",
    ],
    correctAnswer: "Stopping your dribble, then starting another dribble",
    explanation:
      "Once a player ends their dribble, they cannot start another dribble before passing or shooting.",
  },
  {
    id: "rules-002",
    category: "Rules",
    difficulty: "Beginner",
    question: "When does a backcourt violation happen?",
    choices: [
      "Any time the ball touches half court",
      "After a team controls the ball in the frontcourt and returns it to the backcourt",
      "When a defender steals the ball",
      "When a shot misses long",
    ],
    correctAnswer:
      "After a team controls the ball in the frontcourt and returns it to the backcourt",
    explanation:
      "A team must establish frontcourt control before going back across the division line becomes a violation.",
  },
  {
    id: "rules-003",
    category: "Rules",
    difficulty: "Beginner",
    question: "Which play is most likely a charge?",
    choices: [
      "A defender slides under an airborne shooter",
      "A defender has legal guarding position before contact",
      "A defender reaches from behind",
      "A shooter lands untouched",
    ],
    correctAnswer: "A defender has legal guarding position before contact",
    explanation:
      "A charge is usually called when the defender legally establishes position and the offensive player initiates contact.",
  },
  {
    id: "rules-004",
    category: "Rules",
    difficulty: "Intermediate",
    question: "A player catches the ball, takes two steps, and releases a layup. What is this usually?",
    choices: ["Legal", "Double dribble", "Backcourt violation", "Goaltending"],
    correctAnswer: "Legal",
    explanation:
      "In most rule sets, a player may gather the ball and take legal steps into a shot. The exact count depends on the gather.",
  },
  {
    id: "rules-005",
    category: "Rules",
    difficulty: "Beginner",
    question: "What is goaltending?",
    choices: [
      "Blocking a shot before it reaches the rim area",
      "Touching a shot on its downward flight when it has a chance to score",
      "Standing in the paint on offense",
      "Missing a free throw",
    ],
    correctAnswer: "Touching a shot on its downward flight when it has a chance to score",
    explanation:
      "Goaltending protects a shot attempt once it is descending and still has a chance to go in.",
  },
  {
    id: "rules-006",
    category: "Rules",
    difficulty: "Beginner",
    question: "What should a ball handler avoid after picking up their dribble?",
    choices: ["Passing", "Shooting", "Pivoting", "Starting another dribble"],
    correctAnswer: "Starting another dribble",
    explanation:
      "After picking up the dribble, the player can pass, shoot, or pivot, but cannot dribble again.",
  },
  {
    id: "late-001",
    category: "Late Game",
    difficulty: "Intermediate",
    question: "Your team is up by 3 with 8 seconds left. What is the safest defensive goal?",
    choices: [
      "Give up a quick layup",
      "Pressure without fouling and contest the three",
      "Leave the best shooter open",
      "Try a risky steal at half court",
    ],
    correctAnswer: "Pressure without fouling and contest the three",
    explanation:
      "The goal is to make the offense use time and prevent a clean three without giving away free throws.",
  },
  {
    id: "late-002",
    category: "Late Game",
    difficulty: "Beginner",
    question: "Down by 2 with 18 seconds left and the shot clock is off. What should your team look for?",
    choices: [
      "A rushed half-court shot",
      "A quick turnover",
      "The best available shot with time to rebound or foul",
      "Holding until the buzzer no matter what",
    ],
    correctAnswer: "The best available shot with time to rebound or foul",
    explanation:
      "You want a quality look, but leaving some time gives your team another chance if the shot misses.",
  },
  {
    id: "late-003",
    category: "Late Game",
    difficulty: "Intermediate",
    question: "You are down 1 with 6 seconds left and no timeouts. What matters most after a defensive rebound?",
    choices: [
      "Arguing for a timeout",
      "Getting organized quickly and advancing the ball",
      "Walking the ball up slowly",
      "Passing backward to the baseline",
    ],
    correctAnswer: "Getting organized quickly and advancing the ball",
    explanation:
      "Without timeouts, everyone must know time, score, and spacing so the ball gets into scoring position fast.",
  },
  {
    id: "late-004",
    category: "Late Game",
    difficulty: "Beginner",
    question: "Your team is winning and the other team must foul. What should you avoid?",
    choices: [
      "Strong ball security",
      "Passing to a good free throw shooter",
      "Dribbling into a trap near the sideline",
      "Using the whole court",
    ],
    correctAnswer: "Dribbling into a trap near the sideline",
    explanation:
      "Sidelines act like extra defenders. Protect the ball, use passing angles, and make the defense work to foul.",
  },
];
