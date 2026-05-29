<template>
  <footer class="page-footer">
    <div class="page-footer__top"></div>
    <div class="page-footer__main">
      <div class="page-footer__select">
        <nav class="page-footer__menu">
          <a href="#" class="page-footer__menu-link link">Календарь мероприятий</a>
          <a href="#" class="page-footer__menu-link link">Провести мероприятие</a>
          <a href="#" class="page-footer__menu-link link">Стать арендатором</a>
          <a href="#" class="page-footer__menu-link link">Наши проекты</a>
          <a href="#" class="page-footer__menu-link link">Контакты</a>
        </nav>
      </div>
      <form class="page-footer__subscription">
        <label class="field page-footer__field">
          <span class="page-footer__label">Подпишись и будь в курсе происходящего</span>
          <div class="page-footer__send">
            <input
              class="page-footer__input field__input"
              type="email"
              placeholder="Email"
              name="sub_email"
              required
            />
            <button class="btn btn--sub page-footer__btn">Подписаться</button>
          </div>
        </label>
        <label class="check page-footer__agree">
          <input
            class="check__input page-footer__check"
            type="checkbox"
            name="sub_agree"
            required
          />
          <span class="check__mark"></span>
          <span class="page-footer__agree-label check__label--s">Согласен на обработку персональных данных</span>
        </label>
      </form>
    </div>
    <div class="page-footer__bottom">
      <nav class="page-footer__meta">
        <span class="page-footer__copyright">© Millennials 2025</span>
        <a href="#" class="page-footer__policy link">Политика конфиденциальности</a>
        <a href="#" class="page-footer__cookies link">Cookies</a>
      </nav>
      <div class="page-footer__socials">
        <a href="#" class="x-btn page-footer__x-btn">
          <SvgIcon class="x-btn__icon" name="vk" width="24" height="24" />
        </a>
        <a href="#" class="x-btn page-footer__x-btn">
          <SvgIcon class="x-btn__icon" name="x" width="24" height="24" />
        </a>
      </div>
      <div class="page-footer__creators">
        <span class="page-footer__label page-footer__label--c">Создание и продвижение</span>
        <SvgIcon class="page-footer__logo" name="dc_logo" width="80" height="36" />
      </div>
    </div>
  </footer>
</template>

<style lang="less">
.page-footer {
  flex: 0 0 auto;
  padding-top: 50px;
  padding-bottom: 75px;
  .container();

  &__top {
    position: relative;
    height: 2px;
    margin-bottom: 60px;
  }

  &__top::before,
  &__top::after {
    content: "";
    position: absolute;
    top: 0;
    width: 46%;
    height: 2px;
  }

  &__top::before {
    left: 0;
    background: linear-gradient(270deg, rgba(28, 27, 27, 1), rgba(255, 255, 255, 0) 75%);
  }

  &__top::after {
    right: 0;
    background: linear-gradient(to right, rgba(28, 27, 27, 1), rgba(255, 255, 255, 0) 75%);
  }

  &__select {
    grid-area: select;
    display: flex;
    position: relative;
    padding-left: 26px;
  }

  &__select::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: @red;
  }

  &__menu {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;

    @media @bw768 {
      gap: 27px;
    }
  }

  &__menu-link {
    @media @bw1340 {
      font-size: 16px;
      line-height: 22px;
    }

    @media @bw768 {
      font-size: 14px;
      line-height: 19px;
    }
  }

  &__main {
    display: flex;
    justify-content: space-between;
    box-sizing: border-box;
    margin-bottom: 60px;

    @media @bw768 {
      flex-direction: column;
      gap: 60px;
    }
  }

  &__subscription {
    display: flex;
    flex-direction: column;
  }

  &__label {
    font-size: 16px;
    font-weight: 600;
    line-height: 22px;
    margin-top: 0;
    margin-bottom: 14px;

    @media @bw768 {
      font-size: 13px;
      line-height: 18px;
    }

    &--c {
      margin-bottom: 0;

      @media @bw1340 {
        font-size: 14px;
        line-height: 19px;
      }

      @media @bw768 {
        font-size: 14px;
        line-height: 19px;
      }
    }
  }

  &__send {
    display: flex;
    margin-bottom: 15px;
    max-width: 405px;
    min-width: 388px;
    width: 30%;

    @media @bw768 {
      width: 100vw;
      min-width: 0;
      max-width: none;
      margin-left: -20px;
    }
  }

  &__input {
    border-radius: 0;
    padding: 15px 28px;
    font-size: 14px;
    font-weight: 400;
    line-height: 19px;
    height: 49px;
    width: auto;
    flex: 1 1 auto;
    min-width: 0;

    @media @bw768 {
      height: 47px;
      padding: 14.5px 20px;
      font-size: 12px;
      line-height: 16px;
    }
  }

  &__btn {
    flex: 0 0 auto;
    white-space: nowrap;
  }

  &__agree {
    display: flex;
    justify-content: center;
  }

  &__agree-label {
    margin: auto 0;

    @media @bw768 {
      font-size: 12px;
      line-height: 16px;
    }
  }

  &__bottom {
    display: grid;
    grid-template-areas: "meta socials creators";
    grid-template-columns: 1fr auto 1fr;

    @media @bw1340 {
      grid-template-areas:
        "socials socials socials"
        "meta meta creators";
      row-gap: 60px;
    }

    @media @bw768 {
      grid-template-areas:
        "socials"
        "meta"
        "creators";
      grid-template-columns: auto;
      row-gap: 20px;
    }
  }

  &__meta {
    grid-area: meta;
    display: grid;
    grid-template-areas:
      "copyright copyright"
      "policy cookies";
    row-gap: 20px;
    column-gap: 60px;
    justify-content: start;
    justify-items: start;

    @media @bw1340 {
      gap: 14px 15px;
    }

    @media @bw768 {
      grid-template-areas:
        "policy"
        "cookies"
        "copyright";
      justify-content: stretch;
      gap: 15px;
    }
  }

  &__copyright {
    grid-area: copyright;

    @media @bw768 {
      justify-self: end;
      margin-top: 5px;
    }
  }

  &__policy {
    grid-area: policy;
  }

  &__cookies {
    grid-area: cookies;
  }

  &__socials {
    grid-area: socials;
    display: flex;
    justify-self: center;

    @media @bw768 {
      margin-bottom: 40px;
    }
  }

  &__x-btn {
    width: 58px;
    height: 58px;
    margin: 0 22px;

    @media @bw768 {
      margin: 0 15px;
      width: 48px;
      height: 48px;
    }
  }

  &__creators {
    grid-area: creators;
    display: inline-flex;
    justify-content: end;
    align-items: end;
    gap: 9px;
  }

  &__logo {
    margin-bottom: -7px;
  }
}
</style>
