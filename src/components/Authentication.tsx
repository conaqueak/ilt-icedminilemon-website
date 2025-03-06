import React from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import AuthenticationStore from '@/stores/authentication';

export default observer(function Authentication() {
	const [className, setClassName] = React.useState<string>('');

	React.useEffect(() => {
		const classNameList = [];

		if (AuthenticationStore.authenticationMode === 'register') {
			classNameList.push('--mode-register');
		} else if (AuthenticationStore.authenticationMode === 'reset') {
			classNameList.push('--mode-reset');
		} else {
			classNameList.push('--mode-login');
		}

		classNameList.push(`--phase-${AuthenticationStore.authenticationPhase}`);

		setClassName(classNameList.join(' '));
	}, [AuthenticationStore.authenticationMode, AuthenticationStore.authenticationPhase]);

	return (
		<div id="iml-authentication" className={className}>
			<div className="container">
				<div className="background">
					<div className="circle-findback" />
					<div className="circle-register" />
				</div>
				<div className="login">
					<img className="logo" src="./assets/images/icedminilemon-logo-with-text.svg" />
					<h1 className="title">您正在登录账号</h1>
					<div className="content">
						<div className="phase-1">
							<div className="section-title">
								<h2 className="title">欢迎使用电子邮箱进行登录</h2>
								<p>为了保证您的凍小檸账号安全，请使用与您凍小檸账号绑定的电子邮箱进行登录。</p>
								<p>如果您遗忘了账号的认证密码，可以通过左上角的“重置密码”功能更改您的凍小檸账号认证密码。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱地址'
									placeholder='example@domain.com'
									iconLeft='imlui-iconfont-envelope-at'
									onChange={AuthenticationStore.onChangeLoginEmailAddressField}
									valueBindingFunction={AuthenticationStore.bindLoginEmailAddressField}
									isOnError={AuthenticationStore.loginEmailAddressFieldError}
									extraClass="input-field"
								/>
								<IMLUI.TextInput.default
									label='密码'
									hasMessage={true}
									message={AuthenticationStore.loginMessage}
									inputType={AuthenticationStore.loginPasswordFieldShow ? 'text' : 'password'}
									iconLeft='imlui-iconfont-key'
									iconRight={AuthenticationStore.loginPasswordFieldShow ? 'imlui-iconfont-eye-slash' : 'imlui-iconfont-eye'}
									iconRightOnClickFunction={() => { AuthenticationStore.updateLoginPasswordFieldShow(!AuthenticationStore.loginPasswordFieldShow) }}
									onChange={AuthenticationStore.onChangeLoginPasswordField}
									valueBindingFunction={AuthenticationStore.bindLoginPasswordField}
									isOnError={AuthenticationStore.loginPasswordFieldError}
									extraClass="input-field"
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='登录'
									handler={() => { AuthenticationStore.login() }}
									shape='rounded'
									size='large'
									width='max'
									additionalClass='button'
								/>
							</div>
						</div>
						<div className="phase-2">
							<div className="section-title">
								<h2 className="title">您似乎正在新的设备上登录</h2>
								<p>为了确保您的凍小檸账号安全，凍小檸客户服务已向与您账号绑定的电子邮箱 {AuthenticationStore.loginEmailAddressField} 发送了一封电子邮件，请您提供该电子邮件中的验证码。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱验证码'
									hasMessage={true}
									message={AuthenticationStore.loginMessage}
									iconLeft='imlui-iconfont-envelope'
									onChange={AuthenticationStore.resetLoginError}
									valueBindingFunction={AuthenticationStore.bindLoginEmailVerificationField}
									isOnError={AuthenticationStore.loginEmailVerificationFieldError}
									extraClass="input-field"
								/>
								<IMLUI.Button.default
									label={AuthenticationStore.loginEmailVerificationCodeResendButtonText}
									handler={() => { AuthenticationStore.requestLoginEmailVerificationCode() }}
									type='bubble'
									size='large'
									disabled={AuthenticationStore.loginEmailVerificationCodeResendButtonDisabled}
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='返回'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('login', 1) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='登录'
									handler={() => { AuthenticationStore.login() }}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
					</div>
				</div>
				<div className="register">
					<img className="logo" src="./assets/images/icedminilemon-logo-with-text.svg" />
					<h1 className="title">您正在注册账号</h1>
					<div className="content">
						<div className="phase-1">
							<div className="section-title">
								<h2 className="title">使用电子邮箱进行注册</h2>
								<p>创建凍小檸账号时需要您提供一个电子邮箱与您的账号绑定，常见规格的电子邮箱地址都可以使用。</p>
								<p>该电子邮箱会用于但不仅限于：</p>
								<ul>
									<li>登录您的凍小檸账号；</li>
									<li>在任何情况下用于验证您的身份；</li>
									<li>与凍小檸客户服务取得联系；</li>
									<li>接收来自凍小檸的通知邮件。</li>
								</ul>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱地址'
									placeholder='example@domain.com'
									hasMessage={true}
									message={AuthenticationStore.registerEmailAddressFieldMessage}
									iconLeft='imlui-iconfont-envelope-at'
									onChange={AuthenticationStore.resetRegister1Error}
									valueBindingFunction={AuthenticationStore.bindRegisterEmailAddressField}
									isOnError={AuthenticationStore.registerEmailAddressFieldError}
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='下一步'
									handler={() => {
										AuthenticationStore.resetRegister1Error();
										AuthenticationStore.updateAuthenticationModeAndPhaseToRegister2();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
						<div className="phase-2">
							<div className="section-title">
								<h2 className="title">为您的账号创建一个安全的密码</h2>
								<p>构思一串不常见的多字符组合式密码，并用来登录您的凍小檸账号。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='认证密码'
									inputType={AuthenticationStore.registerPasswordFieldShow ? 'text' : 'password'}
									iconLeft='imlui-iconfont-key'
									iconRight={AuthenticationStore.registerPasswordFieldShow ? 'imlui-iconfont-eye-slash' : 'imlui-iconfont-eye'}
									iconRightOnClickFunction={() => { AuthenticationStore.updateRegisterPasswordFieldShow(!AuthenticationStore.registerPasswordFieldShow) }}
									onChange={AuthenticationStore.resetRegister2Error}
									valueBindingFunction={AuthenticationStore.bindRegisterPasswordField}
									isOnError={AuthenticationStore.registerRepeatPasswordFieldError}
									extraClass="input-field"
								/>
								<IMLUI.TextInput.default
									label='确认认证密码'
									hasMessage={true}
									message={AuthenticationStore.registerRepeatPasswordFieldMessage}
									inputType={AuthenticationStore.registerRepeatPasswordFieldShow ? 'text' : 'password'}
									iconLeft='imlui-iconfont-key'
									iconRight={AuthenticationStore.registerRepeatPasswordFieldShow ? 'imlui-iconfont-eye-slash' : 'imlui-iconfont-eye'}
									iconRightOnClickFunction={() => { AuthenticationStore.updateRegisterRepeatPasswordFieldShow(!AuthenticationStore.registerRepeatPasswordFieldShow) }}
									onChange={AuthenticationStore.resetRegister2Error}
									valueBindingFunction={AuthenticationStore.bindRegisterRepeatPasswordField}
									isOnError={AuthenticationStore.registerRepeatPasswordFieldError}
									extraClass="input-field"
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='上一步'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('register', 1) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='下一步'
									handler={() => {
										AuthenticationStore.resetRegister2Error();
										AuthenticationStore.updateAuthenticationModeAndPhaseToRegister3();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
						<div className="phase-3">
							<div className="section-title">
								<h2 className="title">如何称呼您</h2>
								<p>在完成注册之前，您需要提供一个名称以便我们进行称呼，该名称也同时会显示给其他人。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='名称'
									hasMessage={true}
									message={AuthenticationStore.registerNicknameFieldMessage}
									iconLeft='imlui-iconfont-person-bounding-box'
									onChange={AuthenticationStore.resetRegister3Error}
									valueBindingFunction={AuthenticationStore.bindRegisterNicknameField}
									isOnError={AuthenticationStore.registerNicknameFieldError}
									extraClass="input-field"
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='上一步'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('register', 2) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='下一步'
									handler={() => {
										AuthenticationStore.resetRegister3Error();
										AuthenticationStore.updateAuthenticationModeAndPhaseToRegister4();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
						<div className="phase-4">
							<div className="section-title">
								<h2 className="title">验证电子邮箱归属</h2>
								<p>凍小檸客户服务已向您提供的电子邮箱 {AuthenticationStore.registerEmailAddressField} 发送了一封电子邮件，请您提供该电子邮件中的验证码。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱验证码'
									hasMessage={true}
									message={AuthenticationStore.registerEmailVerificationFieldMessage}
									iconLeft='imlui-iconfont-envelope'
									onChange={AuthenticationStore.resetRegister4Error}
									valueBindingFunction={AuthenticationStore.bindRegisterEmailVerificationField}
									isOnError={AuthenticationStore.registerEmailVerificationFieldError}
									extraClass="input-field"
								/>
								<IMLUI.Button.default
									label={AuthenticationStore.registerEmailVerificationCodeResendButtonText}
									handler={() => { AuthenticationStore.requestRegisterEmailVerificationCode() }}
									type='bubble'
									size='large'
									disabled={AuthenticationStore.registerEmailVerificationCodeResendButtonDisabled}
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='上一步'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('register', 3) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='注册'
									handler={() => {
										AuthenticationStore.resetRegister4Error();
										AuthenticationStore.register();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
					</div>
				</div>
				<div className="reset">
					<img className="logo" src="./assets/images/icedminilemon-logo-with-text.svg" />
					<h1 className="title">您正在重置密码</h1>
					<div className="content">
						<div className="phase-1">
							<div className="section-title">
								<h2 className="title">使用电子邮箱进行重置</h2>
								<p>重置凍小檸账号的认证密码时需要您提供与您的账号绑定的电子邮箱。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱地址'
									placeholder='example@domain.com'
									hasMessage={true}
									message={AuthenticationStore.resetEmailAddressFieldMessage}
									iconLeft='imlui-iconfont-envelope-at'
									onChange={AuthenticationStore.resetRegister1Error}
									valueBindingFunction={AuthenticationStore.bindResetEmailAddressField}
									isOnError={AuthenticationStore.resetEmailAddressFieldError}
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='下一步'
									handler={() => {
										AuthenticationStore.resetReset1Error();
										AuthenticationStore.updateAuthenticationModeAndPhaseToReset2();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
						<div className="phase-2">
							<div className="section-title">
								<h2 className="title">为您的账号创建一个新的安全密码</h2>
								<p>构思一串不常见的多字符组合式密码，并用来登录您的凍小檸账号。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='新的认证密码'
									inputType={AuthenticationStore.resetPasswordFieldShow ? 'text' : 'password'}
									iconLeft='imlui-iconfont-key'
									iconRight={AuthenticationStore.resetPasswordFieldShow ? 'imlui-iconfont-eye-slash' : 'imlui-iconfont-eye'}
									iconRightOnClickFunction={() => { AuthenticationStore.updateResetPasswordFieldShow(!AuthenticationStore.resetPasswordFieldShow) }}
									onChange={AuthenticationStore.resetRegister2Error}
									valueBindingFunction={AuthenticationStore.bindResetPasswordField}
									isOnError={AuthenticationStore.resetRepeatPasswordFieldError}
									extraClass="input-field"
								/>
								<IMLUI.TextInput.default
									label='确认新的认证密码'
									hasMessage={true}
									message={AuthenticationStore.resetRepeatPasswordFieldMessage}
									inputType={AuthenticationStore.resetRepeatPasswordFieldShow ? 'text' : 'password'}
									iconLeft='imlui-iconfont-key'
									iconRight={AuthenticationStore.resetRepeatPasswordFieldShow ? 'imlui-iconfont-eye-slash' : 'imlui-iconfont-eye'}
									iconRightOnClickFunction={() => { AuthenticationStore.updateResetRepeatPasswordFieldShow(!AuthenticationStore.resetRepeatPasswordFieldShow) }}
									onChange={AuthenticationStore.resetReset2Error}
									valueBindingFunction={AuthenticationStore.bindResetRepeatPasswordField}
									isOnError={AuthenticationStore.resetRepeatPasswordFieldError}
									extraClass="input-field"
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='上一步'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('reset', 1) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='下一步'
									handler={() => {
										AuthenticationStore.resetRegister2Error();
										AuthenticationStore.updateAuthenticationModeAndPhaseToReset3();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
						<div className="phase-3">
							<div className="section-title">
								<h2 className="title">验证电子邮箱归属</h2>
								<p>凍小檸客户服务已向您提供的电子邮箱 {AuthenticationStore.resetEmailAddressField} 发送了一封电子邮件，请您提供该电子邮件中的验证码。</p>
							</div>
							<div className="section-field">
								<IMLUI.TextInput.default
									label='电子邮箱验证码'
									hasMessage={true}
									message={AuthenticationStore.resetEmailVerificationFieldMessage}
									iconLeft='imlui-iconfont-envelope'
									onChange={AuthenticationStore.resetReset3Error}
									valueBindingFunction={AuthenticationStore.bindResetEmailVerificationField}
									isOnError={AuthenticationStore.resetEmailVerificationFieldError}
									extraClass="input-field"
								/>
								<IMLUI.Button.default
									label={AuthenticationStore.resetEmailVerificationCodeResendButtonText}
									handler={() => { AuthenticationStore.requestResetEmailVerificationCode() }}
									type='bubble'
									size='large'
									disabled={AuthenticationStore.resetEmailVerificationCodeResendButtonDisabled}
								/>
							</div>
							<div className="section-button">
								<IMLUI.Button.default
									label='上一步'
									handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('reset', 2) }}
									shape='rounded'
									size='large'
								/>
								<IMLUI.Button.default
									label='重置'
									handler={() => {
										AuthenticationStore.resetReset3Error();
										AuthenticationStore.reset();
									}}
									shape='rounded'
									size='large'
								/>
							</div>
						</div>
					</div>
				</div>
				<div className="register-guide">
					<p>还没有加入凍小檸吗？</p>
					<IMLUI.Button.default
						label='注册账号'
						handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('register', 1) }}
						type='bubble'
						color='gray'
						shape='rounded'
						size='large'
					/>
				</div>
				<div className="reset-guide">
					<p>不记得密码了吗？</p>
					<IMLUI.Button.default
						label='重置密码'
						handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('reset', 1) }}
						type='bubble'
						color='gray'
						shape='rounded'
						size='large'
					/>
				</div>
				<div className="register-login-guide">
					<p>已经是凍小檸的一员了吗？</p>
					<IMLUI.Button.default
						label='登录账号'
						handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('login', 1) }}
						type='bubble'
						color='gray'
						shape='rounded'
						size='large'
					/>
				</div>
				<div className="reset-login-guide">
					<p>逝去的记忆突然苏醒？</p>
					<IMLUI.Button.default
						label='登录账号'
						handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('login', 1) }}
						type='bubble'
						color='gray'
						shape='rounded'
						size='large'
					/>
				</div>
			</div>
		</div>
	);
});