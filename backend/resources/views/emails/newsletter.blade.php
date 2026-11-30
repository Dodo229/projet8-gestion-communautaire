<div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1c2321;">
    <div style="background: #0f6b4f; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
        <strong style="font-size: 20px;">Adtatis</strong>
        <div style="font-size: 13px; opacity: .8;">Plateforme de gestion communautaire de la Mairie</div>
    </div>
    <div style="background: #ffffff; padding: 24px; border: 1px solid #e4ded1; border-top: none; border-radius: 0 0 12px 12px;">
        <h2 style="color: #0f6b4f; margin-top: 0;">{{ $sujet }}</h2>
        {{-- nl2br(e(...)) : garde les retours à la ligne et protège contre le HTML injecté --}}
        <p style="line-height: 1.6;">{!! nl2br(e($contenu)) !!}</p>
    </div>
    <p style="font-size: 12px; color: #5f6b66; text-align: center;">
        Vous recevez cet e-mail car vous êtes abonné(e) à la newsletter Adtatis.
    </p>
</div>
