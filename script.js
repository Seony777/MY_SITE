document.querySelector("button.logo").addEventListener('click',()=>{
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
})
/* 
로고 클릭시 화면 맨 위로 부드럽게 스크롤 이동
  - 요소노드에 'click' 이벤트 리스너를 등록
  - 클릭 시 콜백함수 실행 (콜백함수: 다른 함수의 인자로 전달되는 함수로 그 안에서 호출)
  * scrollTo: 페이지 절대위치로 스크롤 움직이는 브라우저 객체 내장 메서드
*/

{
const spanEl = document.querySelector("main h2 span");
const txtArr = ['Nothing changes if nothing changes!','No action, no change!','Without action, nothing begins!','Do something, make it happen!','Movement creates progress!'];
let index = 0;
let currentTxt = txtArr[index].split("");
console.log(currentTxt);
/* 
메인 화면에 문구들이 타이핑되듯 한글자씩 생겼다가 사라짐
  - 문구들이 적힐 <span>요소 선택
  - 화면에 출력할 문구들 배열로 저장
  * split: 문자열을 글자 단위 배열로 분리
*/

const writeTxt = function()
{
  spanEl.textContent += currentTxt.shift();
  if(currentTxt.length !== 0) 
  // 배열에 아직 가져와야 하는 글자가 남았다면
  {
    setTimeout(writeTxt, 100);
  }
  else
  // 배열에 남은 글자가 없다면
  {
    currentTxt = spanEl.textContent.split("");
    setTimeout(deleteTxt,3000);
  }
}
/*
텍스트 타이핑 함수
  - currentTxt배열에서 앞의 문구를 꺼내 spanEl에 표시 
  - 배열에 글자가 남았다면 0.1초 후 writeTxt() 다시 실행
  - 배열에 글자가 없다면 문구를 다시 배열에 넣어 0.3초 후 deleteTxt() 실행
  * shift: 배열의 첫번째 요소를 제거 후 그 값을 반환
*/

const deleteTxt = function()
{
  currentTxt.pop();
  spanEl.textContent = currentTxt.join("");
  if(currentTxt.length !== 0)
  {
    setTimeout(deleteTxt,100);
  }
  else
  {
    index = (index+1) % 5;
    currentTxt = txtArr[index].split("");
    writeTxt();
  }
}
/*
텍스트 삭제 함수
  - 화면에 문구가 다 띄워진 상태에서 배열의 마지막 글자를 제거 
  - 남은 글자들을 다 합쳐 spanEl에 표시
  - 배열에 글자가 남았다면 0.1초 후 deleteTxt 다시 실행
  - 배열에 글자가 없다면 다음 문구로 넘어감
  * pop: 배열의 마지막 요소 제거후 반환
  * join: 배열에 있는 요소들을 하나의 문자열로 합쳐줌
*/
writeTxt();
// 처음 실행 시 writeTxt()
}

const headerEl = document.querySelector("header");
window.addEventListener('scroll',
  ()=>
  {
    if(window.scrollY > 100)
    {
      headerEl.classList.add('active');
    }
    else{
      headerEl.classList.remove('active');
    }

  }
)
/*
사용자가 스크롤을 일정 이상내리면 헤더의 스타일을 변경
  - 윈도우 객체에 'scroll' 이벤트리스너 등록
  - 스크롤 할 때마다 콜백함수 실행
  - 스크롤이 100px 이상 내려갈 시 헤더에 'active' 클래스 추가(새로운 css스타일)
  - 스크롤이 100px 이하라면 'active' 클래스 제거(원래 스타일)
  * window.scrollY : 문서 최상단에서 얼마나 스크롤 했는지
  * classList: dom요소에 클래스 추가 및 삭제
*/


