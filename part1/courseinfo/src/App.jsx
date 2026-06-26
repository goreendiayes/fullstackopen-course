const Header = (props) => {
  console.log(props)
  return (
  <h1>{props.course}</h1>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <div>
      <p>{props.parts[0].name} {props.parts[0].exercises}</p>
      <p>{props.parts[1].name} {props.parts[1].exercises} </p>
      <p>{props.parts[2].name} {props.parts[2].exercises}</p>
      {/* <Part parts={props.part} exercises={props.exercises}/> */}
      {/* <Part parts={props} /> */}
    </div>
  )
}

// const Part = (props) => {
//   console.log(props)
//   return (
//     <p>{props.part} {props.exercises}</p>
//   )
// }

const Total = (props) => {
  console.log(props)
  return (
    <p>Number of exercies {props.parts[0].exercises + props.parts[1].exercises + props.parts[2].exercises}</p>
    // <p>Number of exercises {props.total}</p>
  )
}

const App = () => {
  const course = `Half Stack application development`
  const parts = [
    {
      name: `Fundamentals of React`,
      exercises: 10
    },
    {
      name: `Using props to pass data`,
      exercises: 7
    },
    {
      name: `State of a component`,
      exercises: 14
    }
  ]
  // const part1 = {
  //   name: `Fundamentalss of React`,
  //   exercises: 10
  // }
  // const part2 = {
  //   name: `Using props to pass data`,
  //   exercises: 7
  // }
  // const part3 = {
  //   name: `State of a component`,
  //   exercises: 14
  // }


  return (
    <div>
      <Header course={course}/>
      <Content parts={parts} />
      <Total parts={parts} />
      {/* <Part parts={parts} /> */}
      {/* <Content part={part1.name} exercises={part1.exercises}/>
      <Content part={part2.name} exercises={part2.exercises} />
      <Content part={part3.name} exercises={part2.exercises} />
      <Total total={part1.exercises + part2.exercises + part3.exercises} /> */}
    </div>
  )
}

export default App